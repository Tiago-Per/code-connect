# Plano: página de login (apps/web)

## Contexto
O app web ainda é o starter do Vite. Precisamos da página de login do layout anexo: card escuro, banner à esquerda (`public/bannerlogin.png`), formulário à direita, login social com `public/github.png` e `public/gmail.png`, e a marca "corrente" decorativa no fundo. A página de cadastro virá depois com **o mesmo layout**, outro banner e outros campos. Por isso o layout e as peças do formulário precisam ser reutilizáveis desde já. O CLAUDE.md exige Atomic Design, Tailwind, testes ao lado de cada componente e que o Tailwind e o Vitest sejam configurados antes do primeiro componente.

## Passo 1: setup (commit `build(web): ...`)
- `pnpm --filter web add -D tailwindcss @tailwindcss/vite vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event`
- `apps/web/vite.config.ts`: importar `defineConfig` de `vitest/config` e adicionar o plugin `tailwindcss()` e o bloco `test: { environment: 'jsdom', globals: true, setupFiles: ['./src/test/setup.ts'] }` (globals, como na api).
- `src/test/setup.ts`: `import '@testing-library/jest-dom/vitest'`.
- `tsconfig.app.json`: incluir `"vitest/globals"` em `types`.
- Scripts: `test` e `test:watch` no `apps/web/package.json`, e `test:web` no `package.json` da raiz.
- `src/index.css`: trocar pelo `@import "tailwindcss"` e um `@theme` com os tokens (sem valores arbitrários nos componentes):
  - fonte `--font-sans: "Prompt"`, carregada via Google Fonts no `index.html`;
  - cores `page #01080e`, `surface #171d1f`, `brand #81fe88`, `brand-dark`, `on-brand`, `field #bebebe`, `field-text`, `muted`, `decor`.
- Remover o starter: `App.tsx`, `App.css`, `src/assets/*`. `index.html` passa a ter `lang="pt-BR"` e título "Code Connect".

## Passo 2: componentes (commit `feat(web): add login page`)
Cada componente tem um `X.test.tsx` ao lado. Os testes buscam por role ou label e usam `userEvent` para a interação principal. Os imports levam a extensão `.tsx`, tipos via `import type`, sem ponto e vírgula.

**atoms/** (sem dependências, exceto `Checkbox`, que usa `Icon`)
- `Button`: verde e de largura total, com slot `icon` opcional e `type="button"` por padrão.
- `Input` e `Label`: repassam os atributos nativos.
- `Checkbox`: input nativo `appearance-none` com borda verde e ícone de check via `peer-checked`.
- `TextLink`: âncora sublinhada.
- `Divider`: linha com texto no meio ("ou entre com outras contas").
- `SocialButton`: logo e nome do provedor em coluna (`label` e `logoSrc`).
- `Icon`: SVG inline com `name: 'arrow-right' | 'check' | 'clipboard'` e `aria-hidden`.
- `ChainLogo`: SVG decorativo da marca para o fundo.

**molecules/** (servem para login e cadastro)
- `FormField`: `Label` + `Input` ligados por `useId`, com prop `label` e o resto repassado ao input.
- `CheckboxField`: `Checkbox` + `Label`.
- `SocialLogin`: `Divider` + `SocialButton`s (Github e Gmail), com `onSelect(provider)`.
- `AuthSwitchLink`: texto + link com ícone ("Ainda não tem conta? / Crie seu cadastro!"). No cadastro vira "Já tem conta? Faça login".

**organisms/**
- `LoginForm`: campos "Email ou usuário" e "Senha", "Lembrar-me", "Esqueci a senha", botão Login com seta, `SocialLogin` e `AuthSwitchLink`. Props: `onSubmit({ identifier, password, remember })`, `onSocialLogin`, `forgotPasswordHref`, `signUpHref`. Usa campos `required` e lê os valores via `FormData` (não controlado).
- Futuro `SignUpForm`: o mesmo padrão, reutilizando as moléculas.

**templates/**
- `AuthTemplate({ banner: { src, alt }, title, subtitle, children })`: fundo `page` com dois `ChainLogo` (canto superior esquerdo e inferior direito, só em `lg`), card `surface` arredondado e grid `407px | 1fr` a partir de `md`, com o banner escondido no mobile. Na coluna direita ficam `h1`, subtítulo e `children`. **Este é o ponto de reuso do cadastro.**

**pages/**
- `src/pages/LoginPage.tsx`: `AuthTemplate` com o banner de login, título "Login", subtítulo "Boas-vindas! Faça seu login." e `<LoginForm />`. Os handlers ficam aqui quando a API existir.
- `src/main.tsx` renderiza `LoginPage`. Não haverá router ainda: links via `href` para `/cadastro` e `/recuperar-senha`.

## Fora do escopo
- Integração com a API, router, validação além do `required` e a própria página de cadastro.

## Verificação
- `pnpm test:web`: todos os testes passam.
- `pnpm build:web` (o `tsc -b` é a checagem de tipos) e `pnpm lint`.
- `pnpm dev:web`: abrir `http://localhost:5173` e comparar com o layout anexo em largura desktop e mobile.
- Commits: o primeiro de setup e o segundo da página, no padrão Conventional Commits, **só se o usuário pedir**.
