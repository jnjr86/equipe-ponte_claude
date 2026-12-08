import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBlock } from "@/components/ContactBlock";
import { PageHero } from "@/components/PageHero";
import { RichInline, RichText } from "@/components/RichText";
import { Container, Eyebrow, Reveal, Sticker, Title } from "@/components/ui";
import { getOficinas, imageRatio, readContent, type Imagem } from "@/lib/cms";

type PaginaOficinas = {
  etiqueta?: string;
  titulo: string;
  subtitulo?: string;
  descricao_seo: string;
  imagem: Imagem;
  titulo_intro: string;
  texto_intro: string;
  destaque?: string;
  nota?: string;
  referencias?: string;
  etiqueta_lista?: string;
  titulo_lista: string;
};
const pagina = () => readContent<PaginaOficinas>("paginas/oficinas.json");

export function generateMetadata(): Metadata {
  return { title: "Oficinas", description: pagina().descricao_seo, alternates: { canonical: "/oficinas" } };
}

export default function OficinasPage() {
  const p = pagina();
  const oficinas = getOficinas();
  return (
    <>
      <PageHero
        eyebrow={p.etiqueta || undefined}
        tone="tide"
        title={p.titulo}
        text={p.subtitulo ? <RichInline md={p.subtitulo} /> : undefined}
      />

      <section>
        <Container className="flex flex-col items-center gap-14 sm:gap-16">
          <Reveal className="relative w-full max-w-[880px]">
            <div className="relative overflow-hidden rounded-[32px] bg-white" style={{ aspectRatio: imageRatio(p.imagem.arquivo, "4 / 3") }}>
              <Image src={p.imagem.arquivo} alt={p.imagem.descricao} fill sizes="(min-width: 928px) 880px, 100vw" className="object-cover" />
            </div>
            {p.imagem.legenda ? <Sticker className="-bottom-4 right-6">{p.imagem.legenda}</Sticker> : null}
          </Reveal>
          <Reveal delay={0.1} className="flex w-full max-w-3xl flex-col gap-4 rounded-3xl bg-white p-6 text-justify hyphens-auto lg:hyphens-none text-[15px] leading-relaxed text-ink-soft sm:p-8">
            <h2 className="text-[22px] tracking-[-0.03em] text-ink">{p.titulo_intro}</h2>
            <RichText md={p.texto_intro} />
            {p.destaque ? <RichText md={p.destaque} className="font-semibold text-ink" linkClassName="font-medium text-leaf underline underline-offset-4" /> : null}
            {p.nota || p.referencias ? (
              <div className="mt-2 space-y-2 border-t border-ink/10 pt-4 text-[13px] text-ink-muted">
                {p.nota ? <p>{p.nota}</p> : null}
                {p.referencias ? (
                  <p>
                    <span className="font-semibold text-ink-soft">Referências bibliográficas</span>
                    <br />
                    <RichInline md={p.referencias} />
                  </p>
                ) : null}
              </div>
            ) : null}
          </Reveal>
        </Container>
      </section>

      {/* Mini fotos que levam a cada oficina */}
      <section className="pt-12 sm:pt-16">
        <Container>
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
            {p.etiqueta_lista ? <Eyebrow>{p.etiqueta_lista}</Eyebrow> : null}
            <Title>{p.titulo_lista}</Title>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {oficinas.map((o, i) => (
              <Reveal key={o.slug} delay={i * 0.05}>
                <Link href={`/oficinas/${o.slug}`} className="group block rounded-3xl bg-white p-2.5 pb-4 text-center transition-transform hover:-translate-y-1.5 hover:rotate-[-1.5deg]">
                  <span className="relative block aspect-square overflow-hidden rounded-2xl">
                    <Image src={o.foto} alt="" fill sizes="220px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </span>
                  <span className="mt-3 block text-[15px] font-medium">{o.nome}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ContactBlock />
    </>
  );
}
