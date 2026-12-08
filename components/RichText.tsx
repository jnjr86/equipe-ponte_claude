import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/** Estilo padrão dos links dentro dos textos (verde, bold, sublinhado). */
export const TEXT_LINK = "font-bold text-leaf underline decoration-leaf/40 underline-offset-4 transition-colors hover:decoration-leaf";

type Styles = { strongClassName?: string; linkClassName?: string };

const INLINE = /\*\*(.+?)\*\*|__(.+?)__|\[([^\]]+)\]\(([^)\s]+)\)/g;
const unescape = (s: string) => s.replace(/\\([\\`*_{}[\]()#+\-.!|>~])/g, "$1");

/** Negrito (**texto**) e links ([texto](/pagina)) dentro de um trecho; quebras de linha viram <br />. */
function inline(text: string, { strongClassName = "font-semibold text-ink", linkClassName = TEXT_LINK }: Styles, key = ""): ReactNode[] {
  const lines = text.split(/(?:\\|[ ]{2,})?\n/);
  return lines.flatMap((line, li) => {
    const out: ReactNode[] = [];
    if (li > 0) out.push(<br key={`${key}br${li}`} />);
    let last = 0;
    for (const m of line.matchAll(INLINE)) {
      if (m.index > last) out.push(unescape(line.slice(last, m.index)));
      const k = `${key}${li}-${m.index}`;
      const bold = m[1] ?? m[2];
      if (bold !== undefined) {
        out.push(<strong key={k} className={strongClassName}>{unescape(bold)}</strong>);
      } else {
        const href = m[4];
        const label = unescape(m[3]);
        out.push(
          href.startsWith("/") ? (
            <Link key={k} href={href} className={linkClassName}>{label}</Link>
          ) : (
            <a key={k} href={href} className={linkClassName} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{label}</a>
          ),
        );
      }
      last = m.index + m[0].length;
    }
    if (last < line.length) out.push(unescape(line.slice(last)));
    return out;
  });
}

const paragraphs = (md: string) => md.replace(/\r\n/g, "\n").trim().split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

/** Texto do painel como parágrafos <p>, com os estilos do site. */
export function RichText({ md, className, ...styles }: Styles & { md: string; className?: string }) {
  return (
    <>
      {paragraphs(md).map((p, i) => (
        <p key={i} className={className}>{inline(p, styles, `p${i}-`)}</p>
      ))}
    </>
  );
}

/** Texto do painel sem <p> em volta (para subtítulos e frases curtas). */
export function RichInline({ md, ...styles }: Styles & { md: string }) {
  return (
    <>
      {paragraphs(md).map((p, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {inline(p, styles, `i${i}-`)}
        </Fragment>
      ))}
    </>
  );
}

/** Versão sem formatação (para descrições de SEO). */
export const plainText = (md: string) =>
  md.replace(/\*\*(.+?)\*\*|__(.+?)__/g, "$1$2").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\\(.)/g, "$1").replace(/\s+/g, " ").trim();
