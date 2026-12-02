import Image from "next/image";
import Link from "next/link";
import { ContactBlock } from "@/components/ContactBlock";
import { DayScene } from "@/components/DayScene";
import { GardenCard } from "@/components/GardenCard";
import { HomeHero } from "@/components/HomeHero";
import { IconArrow, IconBook, IconMail, IconPalette, IconUsers } from "@/components/Icons";
import { Button, Container, Eyebrow, Reveal, SectionHead, Sticker, Title } from "@/components/ui";
import { equipe, gallery, grupo, home, oficinas } from "@/lib/content";

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-semibold text-leaf underline decoration-leaf/40 underline-offset-4 transition-colors hover:decoration-leaf">
      {children}
    </Link>
  );
}

const pathIcons = [<IconPalette key="p" />, <IconBook key="b" />, <IconUsers key="u" />, <IconMail key="m" />];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Sobre a Ponte */}
      <section className="pt-20 sm:pt-28">
        <Container className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal className="relative lg:sticky lg:top-36">
            <div className="relative aspect-[1439/1080] overflow-hidden rounded-[32px] bg-white">
              <Image src="/img/obra-gabriel-n.jpg" alt="Pintura abstrata com traços em azul, vermelho, preto e amarelo sobre tela branca" fill sizes="(min-width: 1024px) 540px, 100vw" className="object-contain" />
            </div>
            <Sticker className="-bottom-4 right-6">Obra de Gabriel N.</Sticker>
          </Reveal>
          <Reveal delay={0.1} className="hyphens-auto space-y-4 text-justify lg:hyphens-none text-[16px] leading-relaxed text-ink-soft" lang="pt-BR">
            <p>
              <strong className="font-bold text-leaf">A EQUIPE PONTE,</strong> desde 2012, pesquisa e realiza uma proposta clínica de tratamento através da psicanálise e do trabalho em grupo direcionado a crianças, adolescentes e jovens adultos que apresentam sofrimento e/ou significativos impasses no laço social, nas relações consigo e com os outros. Muitas delas possuem diagnósticos que se enquadram no que a linguagem médica define como deficiências (de aprendizagem, deficit cognitivo, etc), síndromes (down, prader willi, rubinstein-taybi, etc), quadros neurológicos (epilepsia, paralisia cerebral, etc) ou diagnósticos psiquiátricos (transtorno do espectro autista, transtorno obsessivo-compulsivo, transtorno bipolar, TDAH, etc), e outras um acentuado sofrimento e dificuldade nos laços sem que possuam qualquer diagnóstico fechado; mas, de modo geral, possuem uma forma muito particular de se relacionarem com a vida.
            </p>
            <p>
              A Ponte oferece um trabalho a partir do dispositivo grupal que se utiliza, da teoria clínica psicanalítica, bem como de diferentes oficinas terapêuticas e artísticas como instrumentos que promovam novas formas de expressão e relação com o mundo.
            </p>
            <p>
              O trabalho com o grupo realizado pela equipe tem uma história e trajetória embasada na experiência clínica com casos graves, através dos trabalhos de análise, acompanhamento terapêutico e o dispositivo grupal, que pode ser melhor compreendida ao acessar o link <TextLink href="/o-grupo">O GRUPO</TextLink>.
            </p>
            <p>
              Todas as oficinas da equipe são ofertas para que cada um possa se investigar e se descobrir em seus gostos, interesses e aptidões, de modo a trazer à tona seus gestos espontâneos e particulares, para além de suas dificuldades e traços limitantes de qualquer diagnóstico que o acompanhe. Com isso, visa tratar os impasses subjetivos e expandir as possibilidades de se colocar junto ao outro e no mundo.
            </p>
            <p>
              O espaço de tratamento em saúde mental oferecido, fundamentado pela teoria psicanalítica, se caracteriza como um trabalho de subjetivação a partir da promoção de diferentes estímulos que cada oficina cuidadosamente estudada e elaborada para isso oferece. O objetivo é fornecer ambiente e intervenção que auxiliem cada participante a descobrir e trazer o que é mais particular de si em suas expressões e que, por conseguinte, avanços psíquicos em suas formas de se expressar e se relacionar de modo geral sejam conquistados.
            </p>
            <p>
              As oficinas não visam o ensinamento das ferramentas artísticas no sentido de uma aprendizagem pedagógica e a construção de repertório artístico rigoroso e/ou profissionalizante, ainda que esse possa ser um efeito secundário.
            </p>
            <p>
              Para saber um pouco mais de cada oficina e de como cada uma delas pode favorecer o tratamento clínico em questão, você pode acessar o link <TextLink href="/oficinas">OFICINAS</TextLink>.
            </p>
            <p>
              A fundamentação teórica para a construção desse trabalho ao redor do público-alvo em questão, das oficinas, assim como outros textos e publicações da equipe e seus membros podem ser encontrados no link <TextLink href="/textos-e-publicacoes">TEXTOS E PUBLICAÇÕES</TextLink>.
            </p>
            <p>
              Para conhecer melhor os membros da equipe é só acessar o link <TextLink href="/a-equipe">A EQUIPE</TextLink>.
            </p>
            <p>
              Se você tem interesse em falar conosco, acesse o link <TextLink href="/contato">CONTATO</TextLink> para nos enviar um email ou entre em contato por meio dos telefones e redes sociais.
            </p>
            <p className="text-left">
              Atenciosamente,
              <br />
              A Equipe
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Oficinas */}
      <section className="pt-24 sm:pt-32" id="oficinas">
        <Container>
          <SectionHead eyebrow="Oficinas" tone="tide" title="Cinco oficinas," accent="um só grupo" text={home.offer} textWidth="max-w-[1060px]" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {oficinas.map((o, i) => (
              <GardenCard key={o.id} id={o.id} index={i} name={o.name} lead={o.lead} href={`/oficinas#${o.id}`} />
            ))}
            <Reveal className="flex flex-col justify-center gap-7 rounded-3xl bg-ink p-8 text-paper sm:col-span-2 sm:p-10 lg:col-span-1">
              <p className="text-[15px] leading-relaxed text-paper/75">{home.notPedagogic}</p>
              <Button href="/oficinas" variant="light" className="self-start">
                Ver as oficinas
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* O grupo — cena interativa */}
      <section className="pt-24 sm:pt-32">
        <Container className="flex flex-col gap-10">
          <Reveal className="flex flex-col items-start gap-4">
            <Eyebrow tone="sage">O grupo</Eyebrow>
            <Title accent="três horas juntos" className="max-w-[1072px]">Quartas e sextas,</Title>
            <p className="max-w-[1072px] text-[15px] leading-relaxed text-ink-soft">{grupo.schedule}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <DayScene />
          </Reveal>
        </Container>
      </section>

      {/* A equipe */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <SectionHead eyebrow="A Equipe" tone="mist" title="Quem faz" accent="a Ponte" text="A Ponte surgiu em 2012 e tem sua equipe formada por psicanalistas graduadas em Psicologia." textWidth="max-w-[750px]" />
          <Reveal className="relative mt-12">
            <div className="relative aspect-[1170/596] overflow-hidden rounded-[32px] bg-white">
              <Image src="/img/equipe.jpg" alt="Os sete integrantes da Equipe Ponte lado a lado, sorrindo, diante de uma parede com pinturas" fill sizes="(min-width: 1120px) 1088px, 100vw" className="object-cover" />
            </div>
            <Sticker className="max-sm:relative max-sm:mx-3 max-sm:-mt-5 sm:-bottom-6 sm:right-6 sm:max-w-[640px]">{equipe.photoCredit}</Sticker>
          </Reveal>
          <Reveal className="mt-8 flex justify-center sm:mt-12 sm:justify-start">
            <Link href="/a-equipe" className="inline-flex items-center gap-2 text-[14px] font-medium text-ink hover:text-leaf">
              Conhecer a equipe <IconArrow width={16} height={16} />
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* Obras e encontros */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <SectionHead eyebrow="Obras e encontros" tone="mint" title="A arte" accent="faz falar" text="Pinturas, bordados, palco e sarau: um pouco do que nasce nas oficinas." />
          <div className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[190px] lg:grid-cols-4">
            {gallery.map((g, i) => (
              <Reveal
                key={g.src}
                delay={(i % 4) * 0.06}
                className={`group relative overflow-hidden rounded-3xl bg-white ${["row-span-2 lg:col-span-2", "", "", "", ""][i] ?? ""}`}
              >
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 540px, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-[12px] font-medium">{g.label}</span>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Caminhos */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <SectionHead eyebrow="Por onde começar" tone="tide" title="Conheça" accent="a Ponte" />
          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            {home.paths.map((p, i) => (
              <Reveal key={p.href} delay={(i % 2) * 0.08}>
                <Link href={p.href} className="group flex h-full flex-col gap-3 rounded-3xl bg-white p-6 transition-transform hover:-translate-y-1">
                  <div className="flex items-start justify-between">
                    <span className="text-[30px] leading-none text-ink/30">{String(i + 1).padStart(2, "0")}</span>
                    <span className="grid size-9 place-items-center rounded-full bg-mint text-leaf">{pathIcons[i]}</span>
                  </div>
                  <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                  <p className="text-[14px] leading-relaxed text-ink-soft">{p.text}</p>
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
