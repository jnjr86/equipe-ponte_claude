import type { Metadata } from "next";
import Image from "next/image";
import { ContactBlock } from "@/components/ContactBlock";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { Container, Reveal, Sticker, Title } from "@/components/ui";
import { getIntegrantes, imageRatio, readContent, type Imagem } from "@/lib/cms";

type PaginaEquipe = {
  titulo: string;
  descricao_seo: string;
  imagem: Imagem;
  texto: string;
  titulo_integrantes: string;
  foto_equipe: Imagem;
  texto_final: string;
};
const pagina = () => readContent<PaginaEquipe>("paginas/a-equipe.json");

export function generateMetadata(): Metadata {
  return { title: "A Equipe", description: pagina().descricao_seo, alternates: { canonical: "/a-equipe" } };
}


const initials = (name: string) =>
  name
    .split(" ")
    .filter((w) => /^[A-ZÀ-Ú]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

export default function EquipePage() {
  const p = pagina();
  const integrantes = getIntegrantes();
  return (
    <>
      <PageHero title={p.titulo} />

      <section>
        <Container>
          <Reveal>
            <figure className="relative mx-auto max-w-[880px]">
              <div className="relative overflow-hidden rounded-[32px] bg-white" style={{ aspectRatio: imageRatio(p.imagem.arquivo, "1672 / 941") }}>
                <Image src={p.imagem.arquivo} alt={p.imagem.descricao} fill priority sizes="(min-width: 928px) 880px, 100vw" className="object-cover" />
              </div>
              {p.imagem.legenda ? (
                <figcaption>
                  <Sticker className="max-sm:relative max-sm:mx-3 max-sm:-mt-5 sm:-bottom-6 sm:right-6">{p.imagem.legenda}</Sticker>
                </figcaption>
              ) : null}
            </figure>
          </Reveal>
        </Container>
      </section>

      <section className="pt-12 sm:pt-16">
        <Container>
          <Reveal className="mx-auto max-w-3xl hyphens-auto text-justify text-[16px] leading-relaxed text-ink-soft lg:hyphens-none">
            <RichText md={p.texto} />
          </Reveal>
        </Container>
      </section>

      <section className="pt-10 sm:pt-12">
        <Container>
          <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
            <Title>{p.titulo_integrantes}</Title>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {integrantes.map((m, i) => (
              <Reveal key={m.slug} delay={(i % 3) * 0.07}>
                <article className="flex h-full items-start gap-4 rounded-3xl bg-white p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6">
                  <span className={`grid size-14 shrink-0 place-items-center rounded-full text-[17px] font-semibold ${i % 2 ? "bg-ink text-paper" : "bg-verde-01 text-ink"}`} aria-hidden>
                    {initials(m.nome)}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.02em]">{m.nome}</h3>
                    <p className="mt-0.5 text-[14px] font-medium text-leaf">{m.profissao}</p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{m.funcao}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="relative mt-12 sm:mt-16">
            <div className="relative overflow-hidden rounded-[32px] bg-white" style={{ aspectRatio: imageRatio(p.foto_equipe.arquivo, "1170 / 596") }}>
              <Image src={p.foto_equipe.arquivo} alt={p.foto_equipe.descricao} fill sizes="(min-width: 1120px) 1088px, 100vw" className="object-cover" />
            </div>
            {p.foto_equipe.legenda ? (
              <Sticker className="max-sm:relative max-sm:mx-3 max-sm:-mt-5 sm:-bottom-6 sm:right-6 sm:max-w-[640px]">{p.foto_equipe.legenda}</Sticker>
            ) : null}
          </Reveal>
          <Reveal className="mx-auto mt-14 max-w-3xl space-y-4 hyphens-auto text-justify text-[16px] leading-relaxed text-ink-soft lg:hyphens-none">
            <RichText md={p.texto_final} />
          </Reveal>
        </Container>
      </section>

      <ContactBlock className="mt-16 sm:mt-24" />
    </>
  );
}
