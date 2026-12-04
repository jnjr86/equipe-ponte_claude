import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBlock } from "@/components/ContactBlock";
import { PageHero } from "@/components/PageHero";
import { Container, Reveal, Sticker, Title } from "@/components/ui";
import { grupo } from "@/lib/content";

export const metadata: Metadata = {
  title: "O Grupo",
  description: "O grupo funciona em dois dias semanais, com uma sequência de oficinas que conversam entre si.",
};

export default function GrupoPage() {
  return (
    <>
      <PageHero title="O Grupo" />

      <section>
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal className="relative">
            <div className="relative aspect-square overflow-hidden rounded-[32px] bg-white">
              <Image src="/img/obra-pedro-m.jpg" alt="Desenho colorido de um grupo de pessoas lado a lado, cada uma de uma cor" fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
            </div>
            <Sticker className="-bottom-4 left-6">
              Obra de Pedro M.
            </Sticker>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-4 rounded-3xl bg-white p-6 text-[15px] leading-relaxed text-ink-soft sm:p-8">
            <p>{grupo.history}</p>
            <p>{grupo.reference}</p>
          </Reveal>
        </Container>
      </section>

      <section className="pt-12 sm:pt-16">
        <Container>
          <Reveal className="mx-auto flex max-w-[800px] flex-col items-center gap-4 text-center">
            <Title>Por que em Grupo?</Title>
          </Reveal>
          <Reveal className="mx-auto mt-8 max-w-3xl space-y-4 hyphens-auto text-justify text-[16px] leading-relaxed text-ink-soft sm:mt-10 lg:hyphens-none">
            <p>Sabemos que a psicanálise surgiu do encontro entre dois, o analista e o analisante.</p>
            <p>Tradicionalmente, ela é uma experiência orientada pela fala do analisante e a escuta do analista.</p>
            <p>
              A associação livre é seu método, pede-se que fale livremente, tudo aquilo que vier. É um espaço/tempo de sigilo, no qual outros não ouvirão aquilo que foi dito, no qual os atos falhos, sonhos, lapsos emergem.
            </p>
            <p>
              Mas e quando os pacientes falam muito pouco ou não falam? E quando alguns não circulam facilmente nesse laço social tão importante para sua própria constituição e avanços subjetivos? Nesses casos o grupo se torna um instrumento de tratamento importante. Não nos constituímos sozinhos, mas a partir do outro e com o outro. Estar no laço social é, portanto, uma construção. Em casos que percebemos a dificuldade de estar e trocar com os outros, o dispositivo grupal se faz uma intervenção em ato. É a partir dele que surgem os impasses de se fazer escutar e de escutar os outros, de esperar o tempo de outra pessoa e de articular o desejo de um com o outro em uma proposta em comum. Muitas vezes, a fantasia de um toca a fantasia de outro, que permite que ela também apareça, como em outras vezes o limite de um serve como barreira para o outro.{" "}
              <span className="font-semibold text-ink">
                Vemos então dois movimentos: o tratamento pelo coletivo sustenta a particularização de cada um, assim como faz a ponte para que, a partir do seu mundo particular, o sujeito possa sustentar uma presença em grupo.
              </span>
            </p>
            <p>
              Para entender um pouco mais de cada oficina e o que elas têm a oferecer para um tratamento em saúde mental a partir da clínica psicanalítica, entre no link{" "}
              <Link href="/oficinas" className="font-bold text-leaf underline decoration-leaf/40 underline-offset-4 transition-colors hover:decoration-leaf">
                OFICINAS
              </Link>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      <ContactBlock />
    </>
  );
}
