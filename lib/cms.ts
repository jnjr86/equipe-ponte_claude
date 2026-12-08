// Leitura do conteúdo editável (pasta content/, gerenciada pelo painel em /admin).
// Usado só no servidor, durante o build: as páginas continuam estáticas.
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

const CONTENT = path.join(process.cwd(), "content");
const PUBLIC = path.join(process.cwd(), "public");

export type Imagem = { arquivo: string; descricao: string; legenda?: string };

export type Oficina = { slug: string; nome: string; ordem: number; foto: string; foto_alt: string; texto: string };
export type Integrante = { slug: string; nome: string; profissao: string; funcao: string; ordem: number };
export type Publicacao = { slug: string; titulo: string; autoria?: string; data: string; resumo?: string; arquivo?: string; link?: string };
export type Evento = { slug: string; titulo: string; data: string; local?: string; descricao?: string; imagem?: string; imagem_alt?: string };

/** Lê um arquivo JSON de content/ (ex.: "paginas/home.json"). */
export function readContent<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(CONTENT, file), "utf8")) as T;
}

/** Lê todos os itens de uma pasta de content/ (ex.: "oficinas"); o nome do arquivo vira o slug. */
function readFolder<T>(dir: string): (T & { slug: string })[] {
  const full = path.join(CONTENT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".json"))
    .map((f) => ({ ...(JSON.parse(fs.readFileSync(path.join(full, f), "utf8")) as T), slug: f.replace(/\.json$/, "") }));
}

const byOrder = <T extends { ordem: number; slug: string }>(a: T, b: T) => a.ordem - b.ordem || a.slug.localeCompare(b.slug);
const byDateDesc = <T extends { data: string }>(a: T, b: T) => b.data.localeCompare(a.data);

export const getOficinas = () => readFolder<Omit<Oficina, "slug">>("oficinas").sort(byOrder);
export const getIntegrantes = () => readFolder<Omit<Integrante, "slug">>("integrantes").sort(byOrder);
export const getPublicacoes = () => readFolder<Omit<Publicacao, "slug">>("publicacoes").sort(byDateDesc);
export const getEventos = () => readFolder<Omit<Evento, "slug">>("eventos").sort(byDateDesc);

/** Proporção real da imagem (ex.: "2000 / 1480"), para a moldura acompanhar a foto enviada. */
export function imageRatio(src: string, fallback = "4 / 3"): string {
  try {
    const { width, height } = imageSize(fs.readFileSync(path.join(PUBLIC, decodeURI(src))));
    return width && height ? `${width} / ${height}` : fallback;
  } catch {
    return fallback;
  }
}

/** Data ISO (aaaa-mm-dd) em português: "8 de dezembro de 2026". */
export function formatDate(iso: string): string {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
}
