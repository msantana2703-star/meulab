# Banco de dados — Meu Laboratório

## Estado

A estrutura inicial do PostgreSQL/Supabase está versionada em:

`migrations/20261203010000_initial_schema.sql`

Esta migração ainda **não foi executada em nenhum projeto Supabase**. O repositório contém apenas o código SQL; não existe conexão com um banco até que o proprietário crie/configure o projeto e aplique a migração.

## O que a migração cria

- `profiles`: perfil associado a `auth.users`.
- `subjects`: disciplinas iniciais (Matemática, Física e Química).
- `school_grades`: 6º ao 9º ano e 1ª à 3ª série do Ensino Médio.
- `sources`: fontes de simulações cadastradas pelo usuário.
- `simulations`: catálogo pessoal de recursos e simulações.
- `simulation_subjects` e `simulation_grades`: relações entre recursos, disciplinas e séries.
- `favorites`: favoritos do usuário.
- `lesson_plans`: planejamentos de aula.

As tabelas que contêm dados pessoais têm `user_id` e políticas RLS. Disciplinas e séries são tabelas de referência com leitura permitida a usuários autenticados e sem políticas de escrita para usuários comuns.

## Como aplicar

1. Crie um projeto no painel do Supabase.
2. Abra **SQL Editor** no projeto.
3. Abra o arquivo de migração neste repositório e copie todo o conteúdo.
4. Cole no SQL Editor e execute.
5. Confira se as tabelas foram criadas em **Table Editor**.

Não execute a migração em um banco que já contenha dados importantes sem revisar previamente o impacto.

## Autenticação

A migração cria um trigger que gera automaticamente um registro em `profiles` quando um usuário é criado em `auth.users`. A autenticação por e-mail e as opções de confirmação ainda precisam ser configuradas no painel do Supabase e integradas ao frontend em uma etapa posterior.

## Segurança

- RLS está habilitado nas tabelas.
- Registros de fontes, simulações, favoritos e planejamentos são limitados ao usuário autenticado proprietário.
- As tabelas de disciplinas e séries são somente leitura para usuários autenticados.
- Não há chave ou senha do Supabase neste repositório.
- No frontend, use somente a chave pública `anon`/publishable com as políticas RLS ativas.
- Nunca coloque `service_role`, senha do banco ou outros segredos em arquivos versionados.

## Limites desta etapa

Esta migração ainda não foi aplicada nem testada contra uma instância real do Supabase. A próxima validação deverá ocorrer em um projeto Supabase novo, antes de conectar o frontend. O catálogo inicial de recursos e as fichas pedagógicas serão alimentados em etapas posteriores.
