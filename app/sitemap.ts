import type { MetadataRoute } from "next";
import { getOficinas } from "@/lib/cms";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/a-equipe", "/o-grupo", "/oficinas", ...getOficinas().map((o) => `/oficinas/${o.slug}`), "/textos-e-publicacoes", "/eventos-e-exposicoes", "/contato"];
  return paths.map((p) => ({ url: `${SITE_URL}${p === "/" ? "" : p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
