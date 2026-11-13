import { test } from "node:test";
import assert from "node:assert/strict";
import { posts as launchIssue } from "../src/content/posts";
import { createMemoryRepos } from "../src/lib/db/memoryRepos";
import { createMongoRepos } from "../src/lib/db/mongoRepos";
import type { Repos } from "../src/lib/db/types";
import { createFakeModels } from "./helpers/fakeModels";

/** Both implementations must behave exactly the same, so they run through the same tests. */
function runContract(label: string, make: () => Repos): void {
  test(`${label}: users can be created and found`, async () => {
    const repos = make();
    const user = await repos.users.create({ name: "Lamia", email: "l@example.com", passwordHash: "hash", role: "reader" });
    assert.ok(user.id);
    assert.equal((await repos.users.findByEmail("l@example.com"))?.id, user.id);
    assert.equal((await repos.users.findById(user.id))?.name, "Lamia");
    assert.equal(await repos.users.findByEmail("nobody@example.com"), null);
    assert.equal(await repos.users.findById("not-a-real-id"), null);
    assert.equal(await repos.users.count(), 1);
  });

  test(`${label}: posts list newest first, filter, search and paginate`, async () => {
    const repos = make();
    const all = await repos.posts.list({ limit: 50 });
    assert.equal(all.total, launchIssue.length);
    assert.equal(all.items[0].slug, "the-perfect-weekend-getaway"); // newest

    const music = await repos.posts.list({ category: "music", limit: 50 });
    assert.ok(music.items.length >= 2 && music.items.every((post) => post.category === "music"));

    const found = await repos.posts.list({ q: "VINYL", limit: 50 });
    assert.ok(found.items.some((post) => post.slug === "why-we-still-buy-vinyl"));
    assert.equal((await repos.posts.list({ q: "zzzzqqqq" })).total, 0);

    const first = await repos.posts.list({ page: 1, limit: 4 });
    const last = await repos.posts.list({ page: 99, limit: 4 });
    assert.equal(first.items.length, 4);
    assert.equal(first.pages, Math.ceil(launchIssue.length / 4));
    assert.equal(last.page, last.pages); // out-of-range pages are clamped
  });

  test(`${label}: a post can be read, replaced and removed`, async () => {
    const repos = make();
    const original = launchIssue[0];
    const read = await repos.posts.bySlug(original.slug);
    assert.equal(read?.title, original.title);
    assert.equal(read?.body.length, original.body.length);
    assert.equal(await repos.posts.bySlug("missing"), null);

    const replaced = await repos.posts.upsert({ ...original, title: "A new title" });
    assert.equal(replaced.created, false);
    assert.equal((await repos.posts.bySlug(original.slug))?.title, "A new title");

    const added = await repos.posts.upsert({ ...original, slug: "brand-new-story", title: "Brand new" });
    assert.equal(added.created, true);

    assert.equal(await repos.posts.remove("brand-new-story"), true);
    assert.equal(await repos.posts.remove("brand-new-story"), false);
  });

  test(`${label}: comments are listed newest first and can be deleted`, async () => {
    const repos = make();
    const first = await repos.comments.create({ slug: "a", userId: "u1", authorName: "Ann", body: "First" });
    await new Promise((resolve) => setTimeout(resolve, 3));
    await repos.comments.create({ slug: "a", userId: "u2", authorName: "Ben", body: "Second" });
    await repos.comments.create({ slug: "b", userId: "u1", authorName: "Ann", body: "Elsewhere" });

    const listed = await repos.comments.listByPost("a");
    assert.deepEqual(listed.map((comment) => comment.body), ["Second", "First"]);
    assert.equal(await repos.comments.countByPost("a"), 2);

    assert.equal((await repos.comments.findById(first.id))?.authorName, "Ann");
    assert.equal(await repos.comments.remove(first.id), true);
    assert.equal(await repos.comments.remove(first.id), false);
    assert.equal(await repos.comments.countByPost("a"), 1);
  });

  test(`${label}: likes and bookmarks toggle per user`, async () => {
    const repos = make();
    assert.deepEqual(await repos.reactions.toggle("like", "a", "u1"), { active: true, count: 1 });
    assert.deepEqual(await repos.reactions.toggle("like", "a", "u2"), { active: true, count: 2 });
    assert.deepEqual(await repos.reactions.toggle("like", "a", "u1"), { active: false, count: 1 });

    await repos.reactions.toggle("bookmark", "a", "u2");
    await repos.reactions.toggle("bookmark", "b", "u2");
    assert.deepEqual(await repos.reactions.state("a", "u2"), { likes: 1, liked: true, bookmarked: true });
    assert.deepEqual(await repos.reactions.state("a"), { likes: 1, liked: false, bookmarked: false });
    assert.deepEqual((await repos.reactions.bookmarkedSlugs("u2")).sort(), ["a", "b"]);
    assert.deepEqual(await repos.reactions.bookmarkedSlugs("u1"), []);
  });

  test(`${label}: newsletter subscribers are unique`, async () => {
    const repos = make();
    assert.equal((await repos.subscribers.insertUnique("a@b.co")).created, true);
    assert.equal((await repos.subscribers.insertUnique("a@b.co")).created, false);
    assert.equal(await repos.subscribers.count(), 1);
  });
}

runContract("memory repos", () => createMemoryRepos());
runContract("mongodb repos (fake models)", () => createMongoRepos(createFakeModels(), async () => undefined));

test("mongodb repos seed the launch issue only when the collection is empty", async () => {
  const models = createFakeModels();
  const repos = createMongoRepos(models, async () => undefined);
  assert.equal(await repos.posts.count(), launchIssue.length);

  await repos.posts.remove("why-we-still-buy-vinyl");
  // A second set of repositories on the same data must not bring the deleted article back
  const again = createMongoRepos(models, async () => undefined);
  assert.equal(await again.posts.count(), launchIssue.length - 1);
});
