"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useToken } from "../lib/useAuthState";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const token = useToken();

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

  return <>{children}</>;
}