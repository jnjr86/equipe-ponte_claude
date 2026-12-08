import type { Metadata } from "next";
import Image from "next/image";
import { ContactBlock } from "@/components/ContactBlock";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { Container, Reveal, Sticker, Title } from "@/components/ui";
import { imageRatio, readContent, type Imagem } from "@/lib/cms";

type PaginaGrupo = { titulo: string; descricao_seo: string; imagem: Imagem; texto: string; titulo_por_que: string; texto_por_que: string };
const pagina = () => readContent<PaginaGrupo>("paginas/o-grupo.json");

export function generateMetadata(): Metadata {
  return { title: "O Grupo", description: pagina().descricao_seo, alternates: { canonical: "/o-grupo" } };
}

export default function GrupoPage() {
  const p = pagina();
  return (
    <>
      <PageHero title={p.titulo} />

      <section>
        <Container>
          <Reveal className="relative mx-auto w-full max-w-3xl">
            <div className="relative overflow-hidden rounded-[32px] bg-white" style={{ aspectRatio: imageRatio(p.imagem.arquivo, "1240 / 654") }}>
              <Image src={p.imagem.arquivo} alt={p.imagem.descricao} fill priority sizes="(min-width: 800px) 768px, 100vw" className="object-cover" />
            </div>
            {p.imagem.legenda ? <Sticker className="-bottom-4 right-6">{p.imagem.legenda}</Sticker> : null}
          </Reveal>
        </Container>
      </section>

      <section className="pt-12 sm:pt-14">
        <Container>
          <Reveal className="mx-auto max-w-3xl space-y-4 hyphens-auto text-justify text-[16px] leading-relaxed text-ink-soft lg:hyphens-none">
            <RichText md={p.texto} />
          </Reveal>
        </Container>
      </section>

      <section className="pt-8 sm:pt-10">
        <Container>
          <Reveal className="mx-auto flex max-w-[800px] flex-col items-center gap-4 text-center">
            <Title><span className="text-leaf">{p.titulo_por_que}</span></Title>
          </Reveal>
          <Reveal className="mx-auto mt-8 max-w-3xl space-y-4 hyphens-auto text-justify text-[16px] leading-relaxed text-ink-soft sm:mt-10 lg:hyphens-none">
            <RichText md={p.texto_por_que} />
          </Reveal>
        </Container>
      </section>

      <ContactBlock />
    </>
  );
}
