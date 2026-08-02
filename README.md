# 💸 Money Tracker

Aplicação web para controle financeiro pessoal. Permite que usuários se cadastrem, façam login e acompanhem suas finanças de forma simples e organizada.

## Tecnologias

| Camada         | Tecnologia                                                                                                             |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Framework      | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)                                         |
| Build          | [Vite](https://vite.dev/)                                                                                              |
| Roteamento     | [React Router v7](https://reactrouter.com/)                                                                            |
| UI             | [Radix UI Themes](https://www.radix-ui.com/themes/docs/overview/getting-started) + [Lucide React](https://lucide.dev/) |
| Backend / Auth | [Supabase](https://supabase.com/)                                                                                      |
| Qualidade      | ESLint + Prettier                                                                                                      |

## Funcionalidades

- ✅ Autenticação com e-mail e senha via Supabase
- ✅ Login social com Google (OAuth)
- ✅ Rotas protegidas — redireciona para `/login` se não autenticado
- ✅ Redireciona usuários já logados para `/dashboard` ao acessar `/login`
- ✅ Tema claro/escuro persistido via `localStorage`

## Estrutura do projeto

```
src/
├── components/
│   ├── PrivateRoute.tsx   # Protege rotas autenticadas
│   └── PublicRoute.tsx    # Bloqueia acesso de usuários já logados
├── contexts/
│   ├── AuthContext.tsx    # Definição do contexto de autenticação
│   └── AuthProvider.tsx   # Provider com integração ao Supabase
├── hooks/
│   └── useAuth.ts         # Hook para consumir o AuthContext
├── lib/
│   └── supabase.ts        # Instância do cliente Supabase
├── pages/
│   ├── DashboardPage.tsx  # Página principal (autenticada)
│   └── LoginPage.tsx      # Página de login/cadastro
├── App.tsx                # Definição das rotas
└── main.tsx               # Ponto de entrada da aplicação
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) v18+
- Uma conta e projeto no [Supabase](https://supabase.com/)

## Configuração

1. **Clone o repositório:**

   ```bash
   git clone <url-do-repositorio>
   cd money-tracker
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**

   Crie um arquivo `.env` na raiz do projeto com as chaves do seu projeto Supabase:

   ```env
   VITE_SUPABASE_URL=https://<seu-projeto>.supabase.co
   VITE_SUPABASE_ANON_KEY=<sua-anon-key>
   ```

   As credenciais estão disponíveis em **Project Settings → API** no painel do Supabase.

4. **(Opcional) Configure o login com Google:**

   No painel do Supabase, acesse **Authentication → Providers → Google** e ative o provedor OAuth com suas credenciais do Google Cloud Console. Adicione `<sua-url>/dashboard` como URL de redirecionamento autorizada.

## Execução

```bash
# Iniciar o servidor de desenvolvimento
npm run dev

# Verificar tipos TypeScript
npx tsc --noEmit

# Lint
npm run lint

# Formatar código
npm run format

# Gerar build de produção
npm run build

# Visualizar build de produção localmente
npm run preview
```

O servidor de desenvolvimento estará disponível em `http://localhost:5173`.

## Rotas

| Rota         | Acesso      | Descrição                  |
| ------------ | ----------- | -------------------------- |
| `/login`     | Público     | Página de login e cadastro |
| `/dashboard` | Autenticado | Página principal do app    |
