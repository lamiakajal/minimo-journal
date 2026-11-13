"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

/** Signs out, then returns to the home page. */
export default function LogoutButton() {
  const router = useRouter();
  const { logout } = useAuth();

  const handleClick = async () => {
    await logout();
    router.push("/");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="label cursor-pointer border border-ink px-6 py-3 transition-colors hover:bg-ink hover:text-paper"
    >
      Sign out
    </button>
  );
}
