# Better Auth Demo — Next.js + GitHub + SQLite

Demo mínimo: login com GitHub via [Better Auth](https://better-auth.com), sessões persistidas em SQLite local (`better-auth.sqlite`, driver `better-sqlite3`).

- `/login` → botão "Entrar com GitHub"
- `/` → "Hello World" + "Logado como …" (com botão **Sair**) ou "Você não está logado"

## 1. Criar o OAuth App no GitHub

Em <https://github.com/settings/developers> → **New OAuth App**:

| Campo | Valor |
| --- | --- |
| Homepage URL | `http://localhost:3000` |
| Authorization callback URL | `http://localhost:3000/api/auth/callback/github` |

Copie o **Client ID** e gere um **Client Secret**.

## 2. Variáveis de ambiente

```bash
cp .env.example .env.local
```

Preencha em `.env.local`:

```env
BETTER_AUTH_SECRET=   # openssl rand -base64 32
BETTER_AUTH_URL=http://localhost:3000
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

## 3. Rodar

```bash
npm install
npx @better-auth/cli migrate   # cria as tabelas user/session/account/verification
npm run dev
```

Abra <http://localhost:3000/login>.

> O pacote `@better-auth/cli` está marcado como deprecated; a doc atual usa `npx auth@latest migrate`, que faz o mesmo.

## Arquivos principais

```
lib/auth.ts                     # betterAuth({ database: new Database("./better-auth.sqlite"), socialProviders.github })
lib/auth-client.ts              # createAuthClient() (better-auth/react)
app/api/auth/[...all]/route.ts  # toNextJsHandler(auth)
app/login/page.tsx              # página de login
app/page.tsx                    # home: lê a sessão no servidor (auth.api.getSession)
components/sign-in-button.tsx   # authClient.signIn.social({ provider: "github" })
components/sign-out-button.tsx  # authClient.signOut()
components/github-icon.tsx      # ícone SVG
```
