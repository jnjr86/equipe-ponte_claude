import type { MetadataRoute } from "next";
import { oficinas } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/a-equipe", "/o-grupo", "/oficinas", ...oficinas.map((o) => `/oficinas/${o.id}`), "/textos-e-publicacoes", "/eventos-e-exposicoes", "/contato"];
  return paths.map((p) => ({ url: `${SITE_URL}${p === "/" ? "" : p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
