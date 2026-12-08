import type { Metadata } from "next";
import { ContactBlock } from "@/components/ContactBlock";
import { HomeHero } from "@/components/HomeHero";
import { RichText } from "@/components/RichText";
import { Container, Reveal } from "@/components/ui";
import { imageRatio, readContent, type Imagem } from "@/lib/cms";

type Home = { descricao_seo: string; imagem: Imagem; texto: string; assinatura: string };
const home = () => readContent<Home>("paginas/home.json");

export function generateMetadata(): Metadata {
  return { description: home().descricao_seo };
}

export default function HomePage() {
  const { imagem, texto, assinatura } = home();
  return (
    <>
      <HomeHero imagem={imagem} ratio={imageRatio(imagem.arquivo, "2000 / 1480")} />

      {/* Sobre a Ponte */}
      <section className="pt-12 sm:pt-14">
        <Container>
          <Reveal className="mx-auto max-w-3xl hyphens-auto space-y-4 text-justify lg:hyphens-none text-[16px] leading-relaxed text-ink-soft" lang="pt-BR">
            <RichText md={texto} strongClassName="font-bold text-leaf" />
            <RichText md={assinatura} className="text-left" strongClassName="font-bold text-leaf" />
          </Reveal>
        </Container>
      </section>

      <ContactBlock />
    </>
  );
}
