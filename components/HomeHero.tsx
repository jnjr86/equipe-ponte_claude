"use client";

import Image from "next/image";
import { Reveal, Sticker } from "./ui";

/** Abertura da Home: obra de Gabriel N. na vertical, centralizada. */
export function HomeHero() {
  return (
    <section className="pt-28 sm:pt-36">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <Reveal className="relative mx-auto w-full max-w-[520px]">
          <div className="relative aspect-[1080/1439] overflow-hidden rounded-[32px] bg-white">
            <Image
              src="/img/obra-gabriel-n-vertical.jpg"
              alt="Pintura abstrata de Gabriel N., na vertical, com traços em azul, vermelho, preto e amarelo sobre tela branca"
              fill
              priority
              sizes="(min-width: 600px) 520px, 100vw"
              className="object-cover"
            />
          </div>
          <Sticker className="-bottom-4 right-6">Obra de Gabriel N.</Sticker>
        </Reveal>
      </div>
    </section>
  );
}
