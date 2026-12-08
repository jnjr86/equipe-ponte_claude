import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBlock } from "@/components/ContactBlock";
import { PageHero } from "@/components/PageHero";
import { Container, Reveal, Sticker, Title } from "@/components/ui";

export const metadata: Metadata = {
  alternates: { canonical: "/o-grupo" },
  title: "O Grupo",
  description: "O grupo acontece uma vez na semana, às sextas-feiras, em um encontro de três horas com uma sequência de oficinas que conversam entre si.",
};

export default function GrupoPage() {
  return (
    <>
      <PageHero title="O Grupo" />

      <section>
        <Container>
          <Reveal className="relative mx-auto w-full max-w-3xl">
            <div className="relative aspect-[1240/654] overflow-hidden rounded-[32px] bg-white">
              <Image src="/img/obra-pedro-m-horizontal.jpg" alt="Desenho colorido de um grupo de pessoas lado a lado, cada uma de uma cor" fill priority sizes="(min-width: 800px) 768px, 100vw" className="object-cover" />
            </div>
            <Sticker className="-bottom-4 right-6">Obra de Pedro M.</Sticker>
          </Reveal>
        </Container>
      </section>

      <section className="pt-12 sm:pt-14">
        <Container>
          <Reveal className="mx-auto max-w-3xl space-y-4 hyphens-auto text-justify text-[16px] leading-relaxed text-ink-soft lg:hyphens-none">
            <p>
              O grupo funciona no formato atual desde o segundo semestre de 2019, mas já teve o número de encontros semanais modificado a depender da necessidade do grupo e/ou de cada participante. Atualmente, o grupo acontece uma vez na semana, nas sextas-feiras em um encontro com três horas de duração e uma sequência de oficinas diferentes (pintura, teatro, música, dança e culinária) e que conversam entre si no que promovem de abertura expressiva para o aprofundamento e desdobramento de aspectos subjetivos de cada participante.
            </p>
            <p>
              Entre 2013 e 2019, a equipe realizou um trabalho grupal com crianças e pré-adolescentes, através dos pilares da inclusão, saída em grupo pela cidade e encontro entre pares. Isso nos levou até a invenção deste novo espaço de trabalho, agora com tempo de encontro ampliado, sequência entre as atividades em um espaço fixo desenvolvido especialmente para a realização das oficinas. Isso só é possível de ser realizado a partir da presença do psicanalista que, com sua escuta e intervenções, permite e promove que o sujeito se expresse e se experimente de forma mais expandida, no sentido de aproveitar ao máximo o que cada um dos instrumentos artísticos têm a oferecer para o trabalho de subjetivação e avanços terapêuticos direcionados às dificuldades e demandas de cada um.
            </p>
            <p>
              Ainda que a circulação na cidade e as saídas possam fazer parte de forma secundária desse espaço quando se fizerem complementares às direções de tratamento em cada caso, o trabalho pelas oficinas visa que o grupo seja um espaço de referência para um público-alvo que enfrenta importantes desafios no laço com os outros, com o próprio corpo e com a linguagem.
            </p>
            <p>
              Nesse sentido, é importante que haja constância, continuidade, sequência e tempo juntos em um processo coletivo de acesso às particularidades do mundo subjetivo de cada um, de modo a ser expresso para o mundo externo em um lugar que promova troca e avanço.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="pt-8 sm:pt-10">
        <Container>
          <Reveal className="mx-auto flex max-w-[800px] flex-col items-center gap-4 text-center">
            <Title><span className="text-leaf">Por que em Grupo?</span></Title>
          </Reveal>
          <Reveal className="mx-auto mt-8 max-w-3xl space-y-4 hyphens-auto text-justify text-[16px] leading-relaxed text-ink-soft sm:mt-10 lg:hyphens-none">
            <p>Sabemos que a psicanálise surgiu do encontro entre dois, o analista e o analisante.</p>
            <p>Tradicionalmente, ela é uma experiência orientada pela fala do analisante e a escuta do analista.</p>
            <p>
              A associação livre é seu método, pede-se que fale livremente, tudo aquilo que vier. É um espaço/tempo de sigilo, no qual outros não ouvirão aquilo que foi dito, no qual os atos falhos, sonhos, lapsos emergem.
            </p>
            <p>
              Mas e quando os pacientes falam muito pouco ou não falam? E quando alguns não circulam facilmente nesse laço social tão importante para sua própria constituição e avanços subjetivos? Nesses casos o grupo se torna um instrumento de tratamento importante. Não nos constituímos sozinhos, mas a partir do outro e com o outro. Estar no laço social é, portanto, uma construção. Em casos que percebemos a dificuldade de estar e trocar com os outros, o dispositivo grupal se faz uma intervenção em ato. É a partir dele que surgem os impasses de se fazer escutar e de escutar os outros, de esperar o tempo de outra pessoa e de articular o desejo de um com o outro em uma proposta em comum. Muitas vezes, a fantasia de um toca a fantasia de outro, que permite que ela também apareça, como em outras vezes o limite de um serve como barreira para o outro.{" "}
              Vemos então dois movimentos: o tratamento pelo coletivo sustenta a particularização de cada um, assim como faz a ponte para que, a partir do seu mundo particular, o sujeito possa sustentar uma presença em grupo.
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
