import Image from "next/image";
import type { Imagem } from "@/lib/cms";
import { Reveal, Sticker } from "./ui";

/** Abertura da Home: obra em destaque, na largura do texto abaixo. */
export function HomeHero({ imagem, ratio }: { imagem: Imagem; ratio: string }) {
  return (
    <section className="pt-28 sm:pt-36">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <Reveal className="relative mx-auto w-full max-w-3xl">
          <div className="relative overflow-hidden rounded-[32px] bg-white" style={{ aspectRatio: ratio }}>
            <Image src={imagem.arquivo} alt={imagem.descricao} fill priority sizes="(min-width: 800px) 768px, 100vw" className="object-cover" />
          </div>
          {imagem.legenda ? <Sticker className="-bottom-4 right-6">{imagem.legenda}</Sticker> : null}
        </Reveal>
      </div>
    </section>
  );
}
