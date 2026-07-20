"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useToken, useRole } from "../lib/useAuthState";
import Navbar from "./Navbar";
import { ShieldAlert } from "lucide-react";

export default function RoleGuard({
  allow, children,
}: {
  allow: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const token = useToken();
  const role = useRole();

  useEffect(() => {
    if (token === null) {
      router.push("/login");
    }
  }, [token, router]);

  if (token === null) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-muted">Loading...</p>
      </main>
    );
  }

  if (role !== allow) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center">
          <ShieldAlert size={40} className="text-red-400" />
          <h1 className="text-xl font-semibold text-foreground">Access Denied</h1>
          <p className="max-w-sm text-sm text-muted">
            Your account role doesn&apos;t have access to this portal. If you just logged in
            before this fix was added, sign out and back in once to refresh your stored role.
          </p>
        </main>
      </>
    );
  }

  return <>{children}</>;
}