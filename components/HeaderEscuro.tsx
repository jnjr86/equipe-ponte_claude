"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

/** Header no estilo do site antigo: faixa escura e logo circular que transborda para baixo. */
export function HeaderEscuro() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink text-paper shadow-[0_10px_30px_-16px_rgba(8,30,41,0.6)]">
      <nav aria-label="Principal" className="relative mx-auto flex h-16 max-w-[1180px] items-center px-4 sm:h-20 sm:px-6">
        <Link href="/" aria-label="Equipe Ponte — início" className="absolute left-4 top-2 z-10 sm:left-6 sm:top-3">
          <Image
            src="/img/logo-circulo.png"
            alt="Equipe Ponte"
            width={851}
            height={851}
            priority
            unoptimized
            className="size-[92px] rounded-full shadow-[0_10px_24px_-10px_rgba(8,30,41,0.7)] sm:size-[128px]"
          />
        </Link>

        <ul className="ml-auto hidden items-center gap-1 xl:flex">
          {nav.slice(1).filter((item) => item.href !== "/contato").map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap px-3 py-2 text-[15px] font-medium transition-colors ${active ? "text-verde-01" : "text-paper/85 hover:text-verde-01"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/contato"
          className="ml-auto hidden whitespace-nowrap rounded-full bg-verde-01 px-5 py-2.5 text-[15px] font-bold text-ink transition-colors hover:bg-paper sm:inline-flex xl:ml-4"
        >
          Fale com a Equipe
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="ml-auto grid size-10 place-items-center sm:ml-3 xl:hidden"
        >
          <span className="relative block h-4 w-6">
            <motion.span animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="absolute left-0 top-0 h-[3px] w-6 rounded bg-paper" />
            <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} className="absolute left-0 top-[7px] h-[3px] w-6 rounded bg-paper" />
            <motion.span animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="absolute left-0 top-[14px] h-[3px] w-6 rounded bg-paper" />
          </span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.ul
              id="menu-mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute right-3 top-[calc(100%+8px)] flex w-[min(320px,calc(100vw-24px))] flex-col gap-1 rounded-3xl bg-ink p-3 shadow-[0_20px_40px_-16px_rgba(8,30,41,0.6)] xl:hidden"
            >
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href || pathname.startsWith(`${item.href}/`) ? "page" : undefined}
                    className={`block rounded-2xl px-4 py-3 text-[17px] ${pathname === item.href || pathname.startsWith(`${item.href}/`) ? "text-verde-01" : "text-paper/90 hover:bg-white/10"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
