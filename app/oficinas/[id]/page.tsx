import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBlock } from "@/components/ContactBlock";
import { PageHero } from "@/components/PageHero";
import { RichText, plainText } from "@/components/RichText";
import { Container, Reveal, Sticker } from "@/components/ui";
import { getOficinas } from "@/lib/cms";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return getOficinas().map((o) => ({ id: o.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const o = getOficinas().find((x) => x.slug === id);
  if (!o) return {};
  return {
    title: `Oficina de ${o.nome.toLowerCase()}`,
    description: plainText(o.texto.split(/\n{2,}/)[0]).slice(0, 155),
    alternates: { canonical: `/oficinas/${o.slug}` },
  };
}

/** Página individual de cada oficina: foto, legenda e texto. */
export default async function OficinaPage({ params }: Props) {
  const { id } = await params;
  const oficinas = getOficinas();
  const i = oficinas.findIndex((x) => x.slug === id);
  if (i < 0) notFound();
  const o = oficinas[i];
  const prev = oficinas[(i + oficinas.length - 1) % oficinas.length];
  const next = oficinas[(i + 1) % oficinas.length];

  return (
    <>
      <PageHero title={o.nome} />

      <section>
        <Container className="flex flex-col items-center gap-14 sm:gap-16">
          <Reveal className="relative w-full max-w-[880px]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-white">
              <Image src={o.foto} alt={o.foto_alt} fill priority sizes="(min-width: 928px) 880px, 100vw" className="object-cover" />
            </div>
            <Sticker className="-bottom-4 right-6">Oficina de {o.nome.toLowerCase()}</Sticker>
          </Reveal>
          <Reveal delay={0.1} className="w-full max-w-3xl space-y-4 rounded-3xl bg-white p-6 text-[15px] leading-relaxed text-ink-soft sm:p-8">
            <RichText md={o.texto} />
          </Reveal>

          <nav aria-label="Outras oficinas" className="flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 text-[15px] font-medium">
            <Link href={`/oficinas/${prev.slug}`} className="rounded-full bg-white px-5 py-2.5 transition-colors hover:bg-mint">
              ← {prev.nome}
            </Link>
            <Link href="/oficinas" className="text-leaf underline decoration-leaf/40 underline-offset-4 hover:decoration-leaf">
              Todas as oficinas
            </Link>
            <Link href={`/oficinas/${next.slug}`} className="rounded-full bg-white px-5 py-2.5 transition-colors hover:bg-mint">
              {next.nome} →
            </Link>
          </nav>
        </Container>
      </section>

      <ContactBlock />
    </>
  );
}
