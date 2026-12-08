# Painel de conteúdo (Decap CMS): arquitetura e configuração

## Como funciona

- **Painel:** `/admin` (arquivos em `public/admin/`). Decap CMS 3.18.0, open source (MIT), carregado do unpkg com versão fixa.
- **Conteúdo editável:** pasta `content/` em JSON.
  - `content/paginas/*.json`: textos, imagens e SEO de cada página.
  - `content/oficinas/*.json`: as 5 oficinas. O nome do arquivo é a URL (`/oficinas/culinaria`). O painel não cria nem apaga oficinas.
  - `content/integrantes/*.json`: os cards da página A Equipe.
  - `content/publicacoes/*.json` e `content/eventos/*.json`: listas. Com a pasta vazia, a página mostra o aviso "Em breve".
  - `content/configuracoes/*.json`: contato (rodapé, WhatsApp, mapa) e o bloco "Fale conosco".
- **Mídia:**
  - Imagens enviadas pelo painel vão para `public/img`.
  - PDFs vão para `public/arquivos`.
- **Leitura no site:**
  - `lib/cms.ts` (servidor, no build).
  - `lib/contato.ts` (também usado por componentes do navegador).
- **Formatação:** os textos aceitam só parágrafos, **negrito** e links. `components/RichText.tsx` desenha cada um com os estilos do site.
- **Fixo, fora do painel:** estrutura, menu (`lib/content.ts`), URLs, layout e estilos.
- **Publicação:** fluxo editorial (rascunho → em revisão → pronto → publicar).
  - Cada rascunho vira uma branch `cms/...` com pull request, e a Netlify gera uma prévia.
  - Ao publicar, o Decap faz o merge na `main`. Netlify e Vercel fazem o deploy automaticamente.

## Domínio

- Endereço oficial: **https://www.equipeponte.com.br** (domínio principal na Netlify; `equipeponte.com.br` redireciona para o `www`).
- DNS na Locaweb (nameservers da Locaweb): registro A `@` → `75.2.60.5` e CNAME `www` → `equipe-ponte-claude.netlify.app`. Certificado HTTPS gratuito (Let's Encrypt), renovado pela Netlify.
- No código: `lib/site.ts` (canonical, Open Graph, `sitemap.xml` e `robots.txt`). O `/admin` fica fora do Google.

## Autenticação

- **Login:** GitHub via **provedor OAuth da Netlify** (`base_url: https://api.netlify.com`).
- **Acesso:** só entra quem tem permissão de escrita no repositório.
- **Não usado:** Netlify Identity / Git Gateway, que foram descontinuados.

## Configuração única

### GitHub

1. **Criar o OAuth App:**
   - Caminho: Settings → Developer settings → OAuth Apps → New OAuth App.
   - Application name: `Painel Equipe Ponte`
   - Homepage URL: `https://www.equipeponte.com.br`
   - Authorization callback URL: `https://api.netlify.com/auth/done`
   - Depois, gerar um **Client secret** e guardar o Client ID e o secret.
2. **Dar acesso à cliente:** convidar a conta GitHub dela como colaboradora do repositório `jnjr86/equipe-ponte_claude`, com permissão **Write** (repositório → Settings → Collaborators).
3. **Proteção da branch:** não ativar proteção na `main` que bloqueie o merge feito pelo painel.

### Netlify

1. **Instalar o provedor OAuth:**
   - Caminho: Project configuration → Access & security → OAuth → Authentication providers → Install provider → **GitHub**.
   - Colar o Client ID e o Client secret.
2. **Ativar as prévias:** em Build & deploy → Deploy Previews, deixar ativo para pull requests. É isso que gera o link "Ver prévia" no painel.

## Testes e publicação

- **Teste local:**
  1. Rodar `npx decap-server`.
  2. Em outro terminal, rodar `npm run dev`.
  3. Abrir `http://localhost:3000/admin`. O painel grava direto nos arquivos locais, sem login.
- **Durante a validação:** `backend.branch` está como `cms-decap` em `public/admin/config.yml`, então as edições de teste não afetam a produção.
- **Ao publicar o painel:** trocar `backend.branch` para `main` antes do merge na `main`.
