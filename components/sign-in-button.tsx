"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { GitHubIcon } from "./github-icon";

export function SignInButton() {
  const [loading, setLoading] = useState(false);

  return (
    <button
      onClick={async () => {
        setLoading(true);
        await authClient.signIn.social({ provider: "github", callbackURL: "/" });
      }}
      disabled={loading}
      className="flex w-full items-center justify-center gap-3 rounded-lg bg-neutral-900 px-4 py-3 font-medium text-white transition hover:bg-neutral-700 disabled:opacity-60 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
    >
      <GitHubIcon />
      {loading ? "Redirecionando..." : "Entrar com GitHub"}
    </button>
  );
}
