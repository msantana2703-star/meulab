# Meu Laboratório

Interface inicial responsiva do projeto educacional **Meu Laboratório**, criada com React, TypeScript e Vite.

## Executar localmente

```bash
npm install
npm run dev
```

## Verificar compilação

```bash
npm run build
npm run lint
```

## Estado atual

- Interface inicial responsiva implementada.
- Navegação visual da aplicação preparada.
- Painel inicial com estados vazios seguros.
- Nenhuma funcionalidade está anunciando dados inexistentes como reais.
- Nenhum dado fictício foi apresentado como catálogo real.
- Supabase, autenticação, banco de dados e persistência ainda não foram configurados.
- Os botões de navegação fazem parte da interface visual; a navegação completa será integrada nas próximas etapas.

## Pendências da Etapa 2

- Dependências devem ser instaladas e validadas no ambiente local.
- É necessário executar `npm run build` e `npm run lint`.
- A próxima etapa dependerá das credenciais públicas do projeto Supabase fornecidas pelo usuário.

## Segurança

Não adicione chaves secretas, `service_role`, senhas ou tokens neste repositório. O frontend poderá usar apenas a chave pública `anon` fornecida pelo projeto Supabase.
