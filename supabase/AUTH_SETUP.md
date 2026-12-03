# Configuração de autenticação do Meu Laboratório

O frontend usa Supabase Auth para cadastro, login, confirmação de e-mail e recuperação de senha.

## Configuração necessária no painel Supabase

No projeto **Meu Laboratório**, abra **Authentication → URL Configuration** e configure:

- **Site URL:** `https://meulab.vercel.app`
- **Redirect URLs:** adicione `https://meulab.vercel.app/**`

Se a Vercel fornecer uma URL de Preview que será usada para testar autenticação, adicione também essa URL específica à lista de Redirect URLs. Não use curingas amplos desnecessariamente.

Salve as alterações. Os nomes dos menus podem variar ligeiramente conforme a versão do painel.

## Confirmação de e-mail

Em **Authentication → Providers → Email**, confira se o provedor de e-mail está habilitado. Para produção, mantenha a confirmação de e-mail ativada. O usuário deverá abrir o link recebido antes de conseguir entrar, caso a confirmação esteja exigida pelo projeto.

O envio padrão de e-mails do Supabase pode ter limites. Para uso contínuo, avalie configurar um provedor SMTP próprio; isso não é necessário para concluir a configuração inicial e não deve gerar contratação sem autorização.

## Fluxos disponíveis no aplicativo

- Cadastro com nome, e-mail e senha.
- Login com e-mail e senha.
- Solicitação de recuperação por e-mail.
- Definição de nova senha após abrir o link de recuperação.
- Persistência da sessão e logout.

## Segurança

- No frontend, use somente a URL do projeto e a chave pública `sb_publishable_...` em variáveis `VITE_*`.
- Nunca coloque `service_role`, senha do banco ou tokens privados no frontend, em arquivos versionados ou em variáveis `VITE_*`.
- Mantenha Row Level Security (RLS) habilitada nas tabelas com dados de usuários.
- A URL de produção e as URLs de Preview autorizadas devem corresponder aos domínios realmente usados.

## Teste manual após configurar

1. Abra `https://meulab.vercel.app`.
2. Crie uma conta usando um e-mail ao qual tenha acesso.
3. Se a confirmação estiver ativa, confirme o endereço pelo e-mail.
4. Entre no aplicativo.
5. Saia da conta e teste novamente o login.
6. Use **Esqueci minha senha** e confirme se o link recebido abre a tela para definir uma nova senha.

A configuração do painel Supabase e os testes reais de entrega de e-mail ainda precisam ser realizados pelo proprietário do projeto.
