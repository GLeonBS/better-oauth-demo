import { Suspense } from "react";
import { headers } from "next/headers";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { SignOutButton } from "@/components/sign-out-button";

async function SessionStatus() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    return (
      <div className="space-y-4">
        <p className="text-neutral-500">Você não está logado</p>
        <Link
          href="/login"
          className="inline-block rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700 dark:bg-white dark:text-neutral-900"
        >
          Ir para o login
        </Link>
      </div>
    );
  }

  const { user } = session;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-3">
        {user.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.image} alt="" className="h-10 w-10 rounded-full" />
        )}
        <p>
          Logado como <strong>{user.name || user.email}</strong>
          <br />
          <span className="text-sm text-neutral-500">{user.email}</span>
        </p>
      </div>
      <p className="text-xs text-neutral-400">
        Sessão expira em {new Date(session.session.expiresAt).toLocaleString("pt-BR")}
      </p>
      <SignOutButton />
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl border border-neutral-200 p-8 text-center shadow-sm dark:border-neutral-800">
        <h1 className="mb-6 text-3xl font-bold">Hello World 👋</h1>
        <Suspense fallback={<p className="text-neutral-400">Carregando...</p>}>
          <SessionStatus />
        </Suspense>
      </div>
    </main>
  );
}
