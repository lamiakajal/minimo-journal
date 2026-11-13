import { test } from "node:test";
import assert from "node:assert/strict";
import { hashPassword, verifyPassword } from "../src/lib/password";

test("a hashed password verifies with the right password only", async () => {
  const hash = await hashPassword("correct horse 42");
  assert.equal(await verifyPassword("correct horse 42", hash), true);
  assert.equal(await verifyPassword("wrong horse 42", hash), false);
});

test("the same password produces different hashes (random salt)", async () => {
  assert.notEqual(await hashPassword("same-password-1"), await hashPassword("same-password-1"));
});

test("the stored hash never contains the password", async () => {
  assert.ok(!(await hashPassword("super-secret-9")).includes("super-secret-9"));
});

test("malformed stored hashes are rejected without throwing", async () => {
  assert.equal(await verifyPassword("anything", ""), false);
  assert.equal(await verifyPassword("anything", "plain-text"), false);
  assert.equal(await verifyPassword("anything", "bcrypt$aa$bb"), false);
  assert.equal(await verifyPassword("anything", "scrypt$zz$zz"), false);
});
