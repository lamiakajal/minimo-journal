import { test } from "node:test";
import assert from "node:assert/strict";
import { commentSchema, loginSchema, newsletterSchema, parsePaging, parseWith, postSchema, registerSchema } from "../src/lib/validation";

test("register: accepts good input and cleans the email", () => {
  const result = parseWith(registerSchema, { name: "  Lamia  ", email: "  Lamia@Example.COM ", password: "pass1234" });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.name, "Lamia");
    assert.equal(result.data.email, "lamia@example.com");
  }
});

test("register: explains every problem per field", () => {
  const result = parseWith(registerSchema, { name: "L", email: "nope", password: "short" });
  assert.equal(result.ok, false);
  if (!result.ok) assert.deepEqual(Object.keys(result.errors).sort(), ["email", "name", "password"]);
});

test("register: passwords need a letter and a number", () => {
  assert.equal(parseWith(registerSchema, { name: "Lamia", email: "a@b.co", password: "onlyletters" }).ok, false);
  assert.equal(parseWith(registerSchema, { name: "Lamia", email: "a@b.co", password: "12345678" }).ok, false);
  assert.equal(parseWith(registerSchema, { name: "Lamia", email: "a@b.co", password: "letters123" }).ok, true);
});

test("login and comment schemas validate", () => {
  assert.equal(parseWith(loginSchema, { email: "a@b.co", password: "x" }).ok, true);
  assert.equal(parseWith(loginSchema, { email: "a@b.co", password: "" }).ok, false);
  assert.equal(parseWith(commentSchema, { body: "  Lovely piece.  " }).ok, true);
  assert.equal(parseWith(commentSchema, { body: " " }).ok, false);
  assert.equal(parseWith(commentSchema, { body: "x".repeat(1001) }).ok, false);
});

test("newsletter schema accepts the optional honeypot", () => {
  assert.equal(parseWith(newsletterSchema, { email: "a@b.co" }).ok, true);
  assert.equal(parseWith(newsletterSchema, { email: "a@b.co", website: "http://spam" }).ok, true);
  assert.equal(parseWith(newsletterSchema, { email: "bad" }).ok, false);
});

const validPost = {
  slug: "a-new-story",
  title: "A new story",
  excerpt: "A short summary of the story.",
  category: "music",
  cover: { src: "/photos/box-1.jpg", alt: "A photo", width: 420, height: 280 },
  authorId: "lamia",
  publishedAt: "2026-11-08",
  body: [{ type: "p", text: "First paragraph." }],
};

test("post schema: accepts a valid article and applies defaults", () => {
  const result = parseWith(postSchema, validPost);
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.deepEqual(result.data.tags, []);
    assert.equal(result.data.featured, false);
  }
});

test("post schema: rejects bad slugs, categories, empty bodies and unknown block types", () => {
  assert.equal(parseWith(postSchema, { ...validPost, slug: "Bad Slug!" }).ok, false);
  assert.equal(parseWith(postSchema, { ...validPost, category: "sports" }).ok, false);
  assert.equal(parseWith(postSchema, { ...validPost, body: [] }).ok, false);
  assert.equal(parseWith(postSchema, { ...validPost, body: [{ type: "script", text: "x" }] }).ok, false);
});

test("parsePaging clamps and defaults", () => {
  assert.deepEqual(parsePaging(new URLSearchParams("page=3&limit=500")), { page: 3, limit: 24 });
  assert.deepEqual(parsePaging(new URLSearchParams("page=-1")), { page: 1, limit: 6 });
});
