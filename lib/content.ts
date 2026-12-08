// Estrutura fixa do site (não editável pelo painel): itens do menu e suas URLs.
// O conteúdo editável fica em content/ e é lido por lib/cms.ts e lib/contato.ts.

export const nav = [
  { href: "/", label: "Home" },
  { href: "/a-equipe", label: "A Equipe" },
  { href: "/o-grupo", label: "O Grupo" },
  { href: "/oficinas", label: "Oficinas" },
  { href: "/textos-e-publicacoes", label: "Textos e Publicações" },
  { href: "/eventos-e-exposicoes", label: "Eventos e Exposições" },
  { href: "/contato", label: "Contato" },
];
