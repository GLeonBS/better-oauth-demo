import { SignInButton } from "@/components/sign-in-button";

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl border border-neutral-200 p-8 text-center shadow-sm dark:border-neutral-800">
        <h1 className="mb-2 text-2xl font-bold">Bem-vindo</h1>
        <p className="mb-6 text-sm text-neutral-500">Entre ou crie sua conta com o GitHub</p>
        <SignInButton />
      </div>
    </main>
  );
}
