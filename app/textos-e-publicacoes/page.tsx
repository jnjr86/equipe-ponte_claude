import type { Metadata } from "next";
import { ContactBlock } from "@/components/ContactBlock";
import { IconBook } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { RichInline, TEXT_LINK } from "@/components/RichText";
import { Container, Reveal } from "@/components/ui";
import { formatDate, getPublicacoes, readContent } from "@/lib/cms";

type PaginaTextos = { titulo: string; subtitulo?: string; descricao_seo: string; aviso_vazio_titulo: string; aviso_vazio_texto: string };
const pagina = () => readContent<PaginaTextos>("paginas/textos-e-publicacoes.json");

export function generateMetadata(): Metadata {
  return { title: "Textos e Publicações", description: pagina().descricao_seo, alternates: { canonical: "/textos-e-publicacoes" } };
}

export default function TextosPage() {
  const p = pagina();
  const publicacoes = getPublicacoes();
  return (
    <>
      <PageHero title={p.titulo} text={p.subtitulo ? <RichInline md={p.subtitulo} /> : undefined} />
      <section>
        <Container>
          {publicacoes.length === 0 ? (
            <Reveal className="mx-auto flex max-w-xl flex-col items-center gap-3 rounded-3xl bg-white px-6 py-12 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-mint text-leaf">
                <IconBook width={24} height={24} />
              </span>
              <h2 className="mt-2 text-[22px] tracking-[-0.03em]">{p.aviso_vazio_titulo}</h2>
              <p className="text-[15px] leading-relaxed text-ink-soft">{p.aviso_vazio_texto}</p>
            </Reveal>
          ) : (
            <div className="mx-auto flex max-w-3xl flex-col gap-3">
              {publicacoes.map((pub, i) => {
                const href = pub.arquivo || pub.link;
                return (
                  <Reveal key={pub.slug} delay={Math.min(i, 3) * 0.05}>
                    <article className="flex items-start gap-4 rounded-3xl bg-white p-5 sm:p-6">
                      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-mint text-leaf" aria-hidden>
                        <IconBook width={24} height={24} />
                      </span>
                      <div className="min-w-0">
                        <h2 className="text-[17px] font-semibold tracking-[-0.02em]">{pub.titulo}</h2>
                        <p className="mt-0.5 text-[14px] font-medium text-leaf">
                          {[pub.autoria, formatDate(pub.data)].filter(Boolean).join(" · ")}
                        </p>
                        {pub.resumo ? <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{pub.resumo}</p> : null}
                        {href ? (
                          <a href={href} target="_blank" rel="noreferrer" className={`mt-3 inline-block text-[14px] ${TEXT_LINK}`}>
                            {pub.arquivo ? "Ler o PDF" : "Acessar o texto"} ↗
                          </a>
                        ) : null}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </Container>
      </section>
      <ContactBlock />
    </>
  );
}
