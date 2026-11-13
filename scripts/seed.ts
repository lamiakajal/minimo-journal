/**
 * Prepares the database:
 *   - publishes the launch issue (safe to run many times)
 *   - creates the administrator from ADMIN_EMAIL and ADMIN_PASSWORD (if set)
 *
 *   npm run seed
 */
import { posts } from "../src/content/posts";
import { getRepos } from "../src/lib/db";
import { hashPassword } from "../src/lib/password";
import { parseWith, registerSchema } from "../src/lib/validation";

async function main(): Promise<void> {
  // Read .env.local like Next.js does (Node 22 has this built in)
  try {
    process.loadEnvFile(".env.local");
  } catch {
    // no .env.local: rely on the real environment
  }

  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI is not set. Add it to .env.local first (see docs/MONGODB.md).");
    process.exit(1);
  }

  const repos = await getRepos();
  console.log(`Connected to ${repos.kind}.`);

  let created = 0;
  for (const post of posts) {
    const result = await repos.posts.upsert(post);
    if (result.created) created += 1;
  }
  console.log(`Articles: ${posts.length} checked, ${created} newly published.`);

  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    console.log("Administrator: skipped (set ADMIN_EMAIL and ADMIN_PASSWORD to create one).");
    return;
  }

  const parsed = parseWith(registerSchema, { name: "Administrator", email, password });
  if (!parsed.ok) {
    console.error("Administrator not created:", parsed.errors);
    process.exit(1);
  }
  if (await repos.users.findByEmail(parsed.data.email)) {
    console.log(`Administrator: ${parsed.data.email} already exists.`);
    return;
  }
  await repos.users.create({
    name: parsed.data.name,
    email: parsed.data.email,
    passwordHash: await hashPassword(parsed.data.password),
    role: "admin",
  });
  console.log(`Administrator created: ${parsed.data.email}`);
}

main()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
