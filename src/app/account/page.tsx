import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LogoutButton from "../../components/auth/LogoutButton";
import ArrowLink from "../../components/ui/ArrowLink";
import StoryCard from "../../components/ui/StoryCard";
import { getRepos } from "../../lib/db";
import { formatDate } from "../../lib/format";
import { getCurrentUser } from "../../lib/session";
import type { Post } from "../../types";

export const metadata: Metadata = {
  title: "Your account",
  robots: { index: false, follow: false },
};

// Depends on the signed-in visitor, so it is rendered for each request
export const dynamic = "force-dynamic";

async function loadReadingList(userId: string): Promise<Post[]> {
  try {
    const repos = await getRepos();
    const slugs = await repos.reactions.bookmarkedSlugs(userId);
    const found = await Promise.all(slugs.map((slug) => repos.posts.bySlug(slug)));
    return found.filter((post): post is Post => post !== null);
  } catch {
    return [];
  }
}

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/account");

  const saved = await loadReadingList(user.id);

  return (
    <div className="px-5 pb-10 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-7xl">
        <p className="label animate-fade-up text-accent">Your account</p>
        <h1 className="animate-fade-up mt-4 text-5xl font-medium sm:text-7xl" style={{ animationDelay: "0.1s" }}>
          Hello, {user.name.split(" ")[0]}.
        </h1>

        <dl className="animate-fade-up mt-10 grid gap-8 border-y border-ink py-8 sm:grid-cols-3" style={{ animationDelay: "0.2s" }}>
          <div>
            <dt className="label text-muted">Email</dt>
            <dd className="mt-1 break-all font-serif text-xl">{user.email}</dd>
          </div>
          <div>
            <dt className="label text-muted">Member since</dt>
            <dd className="mt-1 font-serif text-xl">{formatDate(user.createdAt)}</dd>
          </div>
          <div>
            <dt className="label text-muted">Role</dt>
            <dd className="mt-1 font-serif text-xl capitalize">{user.role === "admin" ? "Administrator" : "Reader"}</dd>
          </div>
        </dl>

        <section className="mt-16" aria-labelledby="reading-list">
          <div className="flex items-end justify-between gap-4">
            <h2 id="reading-list" className="text-4xl font-medium sm:text-5xl">
              Your reading list
            </h2>
            <span className="label text-muted">{saved.length} saved</span>
          </div>

          {saved.length > 0 ? (
            <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {saved.map((post) => (
                <StoryCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-rule p-10">
              <p className="font-display text-3xl font-medium italic">Nothing saved yet.</p>
              <p className="mt-3 max-w-lg text-lg text-muted">
                Tap “Save” under any story and it will wait for you here, for a slow Sunday.
              </p>
              <div className="mt-6">
                <ArrowLink href="/journal">Browse the journal</ArrowLink>
              </div>
            </div>
          )}
        </section>

        <div className="mt-16 border-t border-rule pt-8">
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
