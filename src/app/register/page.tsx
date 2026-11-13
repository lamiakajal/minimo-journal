import type { Metadata } from "next";
import AuthPanel from "../../components/auth/AuthPanel";
import { safeNext } from "../../lib/redirect";

export const metadata: Metadata = {
  title: "Create an account",
  robots: { index: false, follow: false },
};

export default async function RegisterPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return <AuthPanel mode="register" next={safeNext(params.next)} photo="/photos/box-5.jpg" quote="Every road looks better when someone else is walking down it." />;
}
