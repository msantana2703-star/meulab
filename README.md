# Meu Laboratório

Aplicação educacional responsiva construída com React, TypeScript e Vite.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Verificações

```bash
npm run build
npm run lint
```

O GitHub Actions executa instalação, build e lint em pushes para `main` e branches `feature/**`, e em pull requests direcionados a `main`.

## Supabase

O cliente JavaScript do Supabase está preparado em `src/lib/supabase.ts`.

1. Copie `.env.example` para `.env.local`.
2. Preencha `VITE_SUPABASE_URL` com a URL do projeto.
3. Preencha `VITE_SUPABASE_ANON_KEY` com a chave pública anon/publishable.
4. Reinicie o servidor Vite após alterar as variáveis.

Sem as duas variáveis, o cliente permanece indisponível (`null`) e a interface pode continuar sendo desenvolvida sem conexão.

A migração inicial do banco está em `supabase/migrations/20261203010000_initial_schema.sql`. Ela foi aplicada manualmente no projeto Supabase criado para este ambiente; a confirmação de execução e as verificações do painel foram feitas durante a configuração.

## Segurança

- A chave anon/publishable é pública e pode ser usada no frontend, desde que as políticas RLS estejam corretas.
- Nunca exponha `service_role`, senha do banco ou tokens secretos.
- Não desative RLS para fazer a aplicação funcionar.
- Mantenha os dados pessoais isolados pelas políticas do banco.
