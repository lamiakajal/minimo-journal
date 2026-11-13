import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { signToken, verifyToken } from "../src/lib/jwt";

const secret = "a-test-secret-that-is-long-enough-123456";
const claims = { sub: "user-1", name: "Lamia", role: "reader" as const };
const b64 = (value: object): string => Buffer.from(JSON.stringify(value)).toString("base64url");

test("a signed token verifies and returns its claims", () => {
  const token = signToken(claims, secret, 60, 1000);
  const payload = verifyToken(token, secret, 1010);
  assert.equal(payload?.sub, "user-1");
  assert.equal(payload?.name, "Lamia");
  assert.equal(payload?.role, "reader");
  assert.equal(payload?.exp, 1060);
});

test("an expired token is rejected", () => {
  const token = signToken(claims, secret, 60, 1000);
  assert.equal(verifyToken(token, secret, 1060), null);
  assert.equal(verifyToken(token, secret, 5000), null);
});

test("a token signed with another secret is rejected", () => {
  const token = signToken(claims, "another-secret-another-secret-123456", 60, 1000);
  assert.equal(verifyToken(token, secret, 1010), null);
});

test("tampering with the payload invalidates the signature", () => {
  const [header, , signature] = signToken(claims, secret, 60, 1000).split(".");
  const forged = b64({ ...claims, role: "admin", iat: 1000, exp: 9999 });
  assert.equal(verifyToken(`${header}.${forged}.${signature}`, secret, 1010), null);
});

test('tokens with alg "none" or another algorithm are rejected', () => {
  const payload = b64({ ...claims, iat: 1000, exp: 2000 });
  assert.equal(verifyToken(`${b64({ alg: "none", typ: "JWT" })}.${payload}.`, secret, 1010), null);

  // Correctly signed, but claiming a different algorithm in the header
  const header = b64({ alg: "HS512", typ: "JWT" });
  const signature = createHmac("sha256", secret).update(`${header}.${payload}`).digest("base64url");
  assert.equal(verifyToken(`${header}.${payload}.${signature}`, secret, 1010), null);
});

test("malformed tokens are rejected without throwing", () => {
  for (const token of ["", "abc", "a.b", "a.b.c.d", "....", "x.y.z"]) {
    assert.equal(verifyToken(token, secret, 1010), null);
  }
});

test("a validly signed token with unexpected claims is rejected", () => {
  const header = b64({ alg: "HS256", typ: "JWT" });
  const payload = b64({ sub: 7, name: "x", role: "superuser", iat: 1, exp: 99999 });
  const signature = createHmac("sha256", secret).update(`${header}.${payload}`).digest("base64url");
  assert.equal(verifyToken(`${header}.${payload}.${signature}`, secret, 10), null);
});
