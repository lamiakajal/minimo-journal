import type { Metadata } from "next";
import AuthPanel from "../../components/auth/AuthPanel";
import { safeNext } from "../../lib/redirect";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return <AuthPanel mode="login" next={safeNext(params.next)} photo="/photos/box-6.jpg" quote="Three hours without another car, and a road that curved once." />;
}
