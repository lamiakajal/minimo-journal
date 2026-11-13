// Prints a random secret you can use as JWT_SECRET.
//   npm run keygen
import { randomBytes } from "node:crypto";

const secret = randomBytes(48).toString("base64url");

console.log("\nYour new JWT_SECRET (keep it private, never commit it):\n");
console.log(`JWT_SECRET=${secret}\n`);
console.log("Paste the line above into .env.local and into your hosting provider's environment variables.\n");
