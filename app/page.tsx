import Link from "next/link";
import { ContactBlock } from "@/components/ContactBlock";
import { HomeHero } from "@/components/HomeHero";
import { Container, Reveal } from "@/components/ui";

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-bold text-leaf underline decoration-leaf/40 underline-offset-4 transition-colors hover:decoration-leaf">
      {children}
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Sobre a Ponte */}
      <section className="pt-12 sm:pt-14">
        <Container>
          <Reveal className="mx-auto max-w-3xl hyphens-auto space-y-4 text-justify lg:hyphens-none text-[16px] leading-relaxed text-ink-soft" lang="pt-BR">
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

      <ContactBlock className="mt-12 sm:mt-16" />
    </>
  );
}
