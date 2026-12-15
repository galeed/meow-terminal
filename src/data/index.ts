import { corePages } from "./pages-core";
import { distroPages } from "./pages-distros";
import type { Block, ManualPage, PageGroup } from "./types";

export const PAGES: ManualPage[] = [...corePages, ...distroPages];

const PAGE_MAP: Record<string, ManualPage> = Object.fromEntries(PAGES.map((page) => [page.id, page]));

const ALIASES: Record<string, string> = {
  ayuda: "inicio",
  help: "inicio",
  meow: "inicio",
  fs: "archivos",
  fhs: "archivos",
  hier: "archivos",
  chmod: "permisos",
  sudo: "permisos",
  usuarios: "permisos",
  grep: "texto",
  tuberias: "texto",
  pipes: "texto",
  ps: "procesos",
  systemd: "procesos",
  ssh: "red",
  apt: "paquetes",
  dnf: "paquetes",
  pacman: "paquetes",
  bash: "shell",
  x11: "graficos",
  wayland: "graficos",
  gnome: "graficos",
  kde: "graficos",
  rhel: "redhat",
  "red-hat": "redhat",
  suse: "opensuse",
  leap: "opensuse",
  tumbleweed: "opensuse",
  cinnamon: "mint",
  lmde: "mint",
  apk: "alpine",
};

export const GROUPS: { id: PageGroup; label: string; dir: string }[] = [
  { id: "manual", label: "Fundamentos", dir: "fundamentos" },
  { id: "sistema", label: "El sistema", dir: "sistema" },
  { id: "distros", label: "Distribuciones", dir: "distros" },
];

export function getPage(id: string): ManualPage | undefined {
  return PAGE_MAP[id];
}

export function norm(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .trim();
}

export function resolvePageId(token: string): string | undefined {
  const key = norm(token);
  if (!key) return undefined;
  if (PAGE_MAP[key]) return key;
  if (ALIASES[key]) return ALIASES[key];
  const titled = PAGES.find((page) => norm(page.title) === key || norm(page.name) === key);
  return titled?.id;
}

export type DirId = "home" | "fundamentos" | "sistema" | "distros";

export function dirForGroup(group: PageGroup): Exclude<DirId, "home"> {
  if (group === "manual") return "fundamentos";
  if (group === "sistema") return "sistema";
  return "distros";
}

export function pagesIn(dir: Exclude<DirId, "home">): ManualPage[] {
  return PAGES.filter((page) => dirForGroup(page.group) === dir);
}

function blockText(block: Block): string[] {
  switch (block.kind) {
    case "p":
    case "pre":
      return [block.text];
    case "h":
      return [block.text];
    case "ul":
      return block.items;
    case "note":
      return [block.text];
    case "cmds":
      return block.items.flatMap((item) => [item.cmd, item.desc]);
    case "kv":
      return block.rows.flatMap((row) => [row.k, row.v]);
    case "ext":
      return [block.label, block.href];
  }
}

export type Hit = {
  id: string;
  title: string;
  name: string;
  section: string;
  snippet: string;
};

function snippetFor(page: ManualPage, query: string): string {
  if (!query) return page.blurb;
  for (const block of page.blocks) {
    for (const line of blockText(block)) {
      if (norm(line).includes(query)) {
        return line.length > 140 ? `${line.slice(0, 137)}…` : line;
      }
    }
  }
  return page.blurb;
}

export function searchManual(query: string): Hit[] {
  const q = norm(query);
  if (!q) {
    return PAGES.map((page) => ({
      id: page.id,
      title: page.title,
      name: page.name,
      section: page.section,
      snippet: page.blurb,
    }));
  }
  const hits: { hit: Hit; score: number }[] = [];
  for (const page of PAGES) {
    const title = norm(page.title);
    const id = norm(page.id);
    const blurb = norm(page.blurb);
    const body = norm(page.blocks.flatMap(blockText).join("\n"));
    if (![title, id, blurb, body, norm(page.name)].some((part) => part.includes(q))) continue;
    let score = 0;
    if (title.includes(q)) score += 6;
    if (id === q || norm(page.name) === q) score += 5;
    if (blurb.includes(q)) score += 2;
    if (body.includes(q)) score += 1;
    hits.push({
      score,
      hit: {
        id: page.id,
        title: page.title,
        name: page.name,
        section: page.section,
        snippet: snippetFor(page, q),
      },
    });
  }
  hits.sort((a, b) => b.score - a.score || a.hit.title.localeCompare(b.hit.title, "es"));
  return hits.slice(0, 18).map((item) => item.hit);
}
