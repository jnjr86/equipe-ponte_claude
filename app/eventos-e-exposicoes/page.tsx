import type { Metadata } from "next";
import Image from "next/image";
import { ContactBlock } from "@/components/ContactBlock";
import { IconCalendar } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { RichInline, RichText } from "@/components/RichText";
import { Container, Reveal } from "@/components/ui";
import { formatDate, getEventos, readContent } from "@/lib/cms";

type PaginaEventos = { titulo: string; subtitulo?: string; descricao_seo: string; aviso_vazio_titulo: string; aviso_vazio_texto: string };
const pagina = () => readContent<PaginaEventos>("paginas/eventos-e-exposicoes.json");

export function generateMetadata(): Metadata {
  return { title: "Eventos e Exposições", description: pagina().descricao_seo, alternates: { canonical: "/eventos-e-exposicoes" } };
}

export default function EventosPage() {
  const p = pagina();
  const eventos = getEventos();
  return (
    <>
      <PageHero title={p.titulo} text={p.subtitulo ? <RichInline md={p.subtitulo} /> : undefined} />
      <section>
        <Container>
          {eventos.length === 0 ? (
            <Reveal className="mx-auto flex max-w-xl flex-col items-center gap-3 rounded-3xl bg-white px-6 py-12 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-mint text-leaf">
                <IconCalendar width={24} height={24} />
              </span>
              <h2 className="mt-2 text-[22px] tracking-[-0.03em]">{p.aviso_vazio_titulo}</h2>
              <p className="text-[15px] leading-relaxed text-ink-soft">{p.aviso_vazio_texto}</p>
            </Reveal>
          ) : (
            <div className="grid items-start gap-3 sm:grid-cols-2">
              {eventos.map((ev, i) => (
                <Reveal key={ev.slug} delay={(i % 2) * 0.07}>
                  <article className="flex flex-col rounded-3xl bg-white p-2.5 pb-6">
                    {ev.imagem ? (
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl">
                        <Image src={ev.imagem} alt={ev.imagem_alt || ""} fill sizes="(min-width: 640px) 540px, 100vw" className="object-cover" />
                      </span>
                    ) : null}
                    <div className="px-3.5 pt-4">
                      <p className="text-[14px] font-medium text-leaf">{[formatDate(ev.data), ev.local].filter(Boolean).join(" · ")}</p>
                      <h2 className="mt-1 text-[19px] font-semibold tracking-[-0.02em]">{ev.titulo}</h2>
                      {ev.descricao ? (
                        <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-ink-soft">
                          <RichText md={ev.descricao} />
                        </div>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>
      <ContactBlock />
    </>
  );
}
