"use client";

import bloco from "@/content/configuracoes/bloco-fale-conosco.json";
import { Button, Container, Reveal } from "./ui";

/** Bloco escuro de fechamento: título, texto de apoio e botão, centralizados. */
export function ContactBlock({
  title = bloco.titulo,
  accent,
  text = bloco.texto,
  showButton = true,
  className = "mt-12 sm:mt-16",
}: {
  title?: string;
  accent?: string;
  text?: string;
  showButton?: boolean;
  /** Espaço acima do bloco. */
  className?: string;
}) {
  return (
    <section className={className}>
      <Container>
        <Reveal className="flex flex-col items-center gap-5 rounded-[32px] bg-ink px-6 py-14 text-center sm:px-10 sm:py-20">
          <h2 className="font-display text-[clamp(2rem,4.4vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.035em] text-paper">
            {accent ? `${title} ${accent}` : title}
          </h2>
          <p className="max-w-[650px] text-[15px] leading-relaxed text-paper/70">{text}</p>
          {showButton && (
            <Button href="/contato" variant="light" className="mt-2">
              {bloco.botao}
            </Button>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
