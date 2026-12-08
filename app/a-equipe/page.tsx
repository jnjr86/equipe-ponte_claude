import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBlock } from "@/components/ContactBlock";
import { PageHero } from "@/components/PageHero";
import { Container, Reveal, Sticker, Title } from "@/components/ui";
import { equipe } from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/a-equipe" },
  title: "A Equipe",
  description: "A Ponte surgiu em 2012 e tem sua equipe formada por psicanalistas graduadas em Psicologia.",
};


const initials = (name: string) =>
  name
    .split(" ")
    .filter((w) => /^[A-ZÀ-Ú]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

export default function EquipePage() {
  return (
    <>
      <PageHero title="A Equipe" />

      <section>
        <Container>
          <Reveal>
            <figure className="relative mx-auto max-w-[880px]">
              <div className="relative aspect-[1672/941] overflow-hidden rounded-[32px] bg-white">
                <Image
                  src="/img/lista-presencas-pedro-m.jpg"
                  alt="Desenho em canetinha azul, marrom e amarela com dezenas de figuras de pessoas e seus nomes, e a frase Saudades de vocês"
                  fill
                  priority
                  sizes="(min-width: 928px) 880px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption>
                <Sticker className="max-sm:relative max-sm:mx-3 max-sm:-mt-5 sm:-bottom-6 sm:right-6">
                  Lista de presenças e ausências no grupo Ponte - Pedro M.
                </Sticker>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      <section className="pt-12 sm:pt-16">
        <Container>
          <Reveal className="mx-auto max-w-3xl hyphens-auto text-justify text-[16px] leading-relaxed text-ink-soft lg:hyphens-none">
            <p>
              A Ponte surgiu em 2012 e teve, desde o início, sua equipe formada por psicanalistas graduadas em Psicologia e que trabalham por meio de diferentes dispositivos: análise (terapia) em consultório, acompanhamento terapêutico e atendimento em grupo, sendo este último o trabalho específico da Equipe Ponte, conforme melhor explicitado nos outros links do site o{" "}
              <Link href="/o-grupo" className="font-bold text-leaf underline decoration-leaf/40 underline-offset-4 transition-colors hover:decoration-leaf">
                GRUPO
              </Link>{" "}
              e{" "}
              <Link href="/oficinas" className="font-bold text-leaf underline decoration-leaf/40 underline-offset-4 transition-colors hover:decoration-leaf">
                OFICINAS
              </Link>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="pt-10 sm:pt-12">
        <Container>
          <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
            <Title accent="sete coordenadores:">Atualmente, a equipe conta com</Title>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {equipe.members.map((m, i) => (
              <Reveal key={m.name} delay={(i % 3) * 0.07}>
                <article className="flex h-full items-start gap-4 rounded-3xl bg-white p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6">
                  <span className={`grid size-14 shrink-0 place-items-center rounded-full text-[17px] font-semibold ${i % 2 ? "bg-ink text-paper" : "bg-verde-01 text-ink"}`} aria-hidden>
                    {initials(m.name)}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.02em]">{m.name}</h3>
                    <p className="mt-0.5 text-[14px] font-medium text-leaf">Psicanalista</p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{m.role}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="relative mt-12 sm:mt-16">
            <div className="relative aspect-[1170/596] overflow-hidden rounded-[32px] bg-white">
              <Image src="/img/equipe.jpg" alt="Os sete integrantes da Equipe Ponte lado a lado, sorrindo, diante de uma parede com pinturas" fill sizes="(min-width: 1120px) 1088px, 100vw" className="object-cover" />
            </div>
            <Sticker className="max-sm:relative max-sm:mx-3 max-sm:-mt-5 sm:-bottom-6 sm:right-6 sm:max-w-[640px]">{equipe.photoCredit}</Sticker>
          </Reveal>
          <Reveal className="mx-auto mt-14 max-w-3xl space-y-4 hyphens-auto text-justify text-[16px] leading-relaxed text-ink-soft lg:hyphens-none">
            <p>
              A Equipe conta também com algumas parcerias (semestrais e/ou anuais) de estagiários de faculdades de Psicologia da cidade de São Paulo e de mestrandos da USP.
            </p>
            <p>
              Para entrar em contato conosco clique no link{" "}
              <Link href="/contato" className="font-bold text-leaf underline decoration-leaf/40 underline-offset-4 transition-colors hover:decoration-leaf">
                CONTATO
              </Link>{" "}
              e escreva para nós ou entre em nossas páginas nas redes sociais.
            </p>
          </Reveal>
        </Container>
      </section>

      <ContactBlock className="mt-16 sm:mt-24" />
    </>
  );
}
