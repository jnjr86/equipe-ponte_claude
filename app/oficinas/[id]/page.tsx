import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBlock } from "@/components/ContactBlock";
import { PageHero } from "@/components/PageHero";
import { Container, Reveal, Sticker } from "@/components/ui";
import { oficinas } from "@/lib/content";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return oficinas.map((o) => ({ id: o.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const o = oficinas.find((x) => x.id === id);
  if (!o) return {};
  return {
    title: `Oficina de ${o.name.toLowerCase()}`,
    description: o.paragraphs[0].slice(0, 155),
    alternates: { canonical: `/oficinas/${o.id}` },
  };
}

/** Página individual de cada oficina: foto, legenda e texto. */
export default async function OficinaPage({ params }: Props) {
  const { id } = await params;
  const i = oficinas.findIndex((x) => x.id === id);
  if (i < 0) notFound();
  const o = oficinas[i];
  const prev = oficinas[(i + oficinas.length - 1) % oficinas.length];
  const next = oficinas[(i + 1) % oficinas.length];

  return (
    <>
      <PageHero title={o.name} />

      <section>
        <Container className="flex flex-col items-center gap-14 sm:gap-16">
          <Reveal className="relative w-full max-w-[880px]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-white">
              <Image src={o.photo} alt={o.alt} fill priority sizes="(min-width: 928px) 880px, 100vw" className="object-cover" />
            </div>
            <Sticker className="-bottom-4 right-6">Oficina de {o.name.toLowerCase()}</Sticker>
          </Reveal>
          <Reveal delay={0.1} className="w-full max-w-3xl space-y-4 rounded-3xl bg-white p-6 text-[15px] leading-relaxed text-ink-soft sm:p-8">
            {o.paragraphs.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </Reveal>

          <nav aria-label="Outras oficinas" className="flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 text-[15px] font-medium">
            <Link href={`/oficinas/${prev.id}`} className="rounded-full bg-white px-5 py-2.5 transition-colors hover:bg-mint">
              ← {prev.name}
            </Link>
            <Link href="/oficinas" className="text-leaf underline decoration-leaf/40 underline-offset-4 hover:decoration-leaf">
              Todas as oficinas
            </Link>
            <Link href={`/oficinas/${next.id}`} className="rounded-full bg-white px-5 py-2.5 transition-colors hover:bg-mint">
              {next.name} →
            </Link>
          </nav>
        </Container>
      </section>

      <ContactBlock />
    </>
  );
}
