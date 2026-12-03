# Banco de dados — Meu Laboratório

## Estado

A migração inicial está versionada em:

`migrations/20261203010000_initial_schema.sql`

Ela foi executada no projeto Supabase `meu-laboratório`, na região South America (São Paulo). A tabela de disciplinas foi conferida no painel e as políticas RLS das tabelas `favorites` e `simulations` foram verificadas visualmente.

## Estrutura criada

- `profiles`: perfil associado a `auth.users`.
- `subjects`: Matemática, Física e Química.
- `school_grades`: 6º ao 9º ano e 1ª à 3ª série do Ensino Médio.
- `sources`: fontes cadastradas pelo usuário.
- `simulations`: catálogo pessoal de recursos e simulações.
- `simulation_subjects` e `simulation_grades`: relações entre recursos, disciplinas e séries.
- `favorites`: favoritos do usuário.
- `lesson_plans`: planejamentos de aula.

## Segurança

- RLS está habilitado nas tabelas pela migração.
- Dados de fontes, simulações, favoritos e planejamentos são limitados ao usuário autenticado proprietário.
- Disciplinas e séries são tabelas de referência, com leitura para usuários autenticados.
- A API de Dados deve expor somente as tabelas necessárias; mantenha a exposição automática de novas tabelas desativada.
- A chave usada no frontend deve ser somente anon/publishable, com RLS ativa.
- Nunca coloque `service_role`, senha do banco ou outros segredos no repositório.

## Cliente frontend

O cliente Supabase está preparado em `src/lib/supabase.ts`. Configure as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` em `.env.local` no desenvolvimento e no ambiente de hospedagem.

## Próximas etapas

1. Configurar as variáveis públicas no ambiente de desenvolvimento/hospedagem.
2. Implementar autenticação por e-mail.
3. Testar leitura e escrita com um usuário autenticado.
4. Só então conectar catálogo, favoritos e planejamentos à interface.
