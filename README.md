# Meu Laboratório

Interface inicial responsiva do projeto educacional **Meu Laboratório**, criada com React, TypeScript e Vite.

## Executar localmente

```bash
npm install
npm run dev
```

## Verificações

```bash
npm run build
npm run lint
```

O GitHub Actions executa automaticamente os três comandos (`npm install`, `npm run build` e `npm run lint`) em pushes para `main` e branches `feature/**`, e em pull requests direcionados a `main`. O resultado aparece na aba **Actions** do GitHub.

## Estado atual

- Interface inicial responsiva implementada.
- Painel inicial com estados vazios, sem apresentar dados fictícios como reais.
- O menu lateral em telas estreitas pode ser aberto e fechado.
- Controles de catálogo, pesquisa, perfil e planejamento estão desabilitados intencionalmente porque os módulos ainda não foram implementados.
- Supabase, autenticação, banco de dados e persistência ainda não foram configurados.

## Segurança

Não adicione chaves secretas, `service_role`, senhas ou tokens neste repositório. O frontend poderá usar apenas a chave pública `anon` fornecida pelo projeto Supabase.
