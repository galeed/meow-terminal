import {
  dirForGroup,
  getPage,
  norm,
  pagesIn,
  resolvePageId,
  searchManual,
  type DirId,
} from "@/data";
import type { Block, ManualPage } from "@/data/types";

export type Cwd = { kind: "dir"; id: DirId } | { kind: "page"; id: string };

export type OutLine = { tone: "text" | "dim" | "cmd" | "warn" | "title"; text: string };

export type ShellEffect =
  | { type: "clear" }
  | { type: "gui" }
  | { type: "page"; id: string }
  | { type: "note"; pageId: string; text: string };

export type ShellResult = {
  lines: OutLine[];
  cwd: Cwd;
  effect?: ShellEffect;
};

const DIRS: Exclude<DirId, "home">[] = ["fundamentos", "sistema", "distros"];

export function cwdPath(cwd: Cwd): string {
  if (cwd.kind === "dir") return cwd.id === "home" ? "~" : `~/${cwd.id}`;
  const page = getPage(cwd.id);
  const dir = page ? dirForGroup(page.group) : "sistema";
  return `~/${dir}/${cwd.id}`;
}

function parent(cwd: Cwd): Cwd {
  if (cwd.kind === "page") {
    const page = getPage(cwd.id);
    return { kind: "dir", id: page ? dirForGroup(page.group) : "home" };
  }
  if (cwd.id === "home") return cwd;
  return { kind: "dir", id: "home" };
}

function step(cwd: Cwd, name: string): Cwd | { error: string } {
  if (name === "." || name === "") return cwd;
  if (name === "..") return parent(cwd);
  if (name === "~") return { kind: "dir", id: "home" };
  if (cwd.kind === "dir" && cwd.id === "home" && DIRS.includes(name as Exclude<DirId, "home">)) {
    return { kind: "dir", id: name as Exclude<DirId, "home"> };
  }
  const pageId = resolvePageId(name);
  if (!pageId) return { error: `no existe: ${name}` };
  const page = getPage(pageId);
  if (!page) return { error: `no existe: ${name}` };
  if (cwd.kind === "dir" && cwd.id !== "home" && dirForGroup(page.group) !== cwd.id) {
    return { error: `no está en este directorio: ${name}` };
  }
  return { kind: "page", id: pageId };
}

function walk(cwd: Cwd, raw: string): Cwd | { error: string } {
  if (raw === "~" || raw === "") return { kind: "dir", id: "home" };
  const absolute = raw.startsWith("~/") || raw === "~";
  let cursor: Cwd = absolute ? { kind: "dir", id: "home" } : cwd;
  const body = raw.replace(/^~\//, "").replace(/^~$/, "");
  if (!body) return cursor;
  for (const part of body.split("/").filter(Boolean)) {
    const next = step(cursor, part);
    if ("error" in next) return next;
    cursor = next;
  }
  return cursor;
}

function pageLines(page: ManualPage): OutLine[] {
  const lines: OutLine[] = [
    { tone: "title", text: `${page.name}(${page.section})  ${page.title}` },
    { tone: "text", text: page.blurb },
    { tone: "text", text: "" },
  ];
  for (const block of page.blocks) lines.push(...renderBlock(block));
  lines.push({ tone: "dim", text: "escribe gui para leerlo en el escritorio." });
  return lines;
}

function renderBlock(block: Block): OutLine[] {
  switch (block.kind) {
    case "h":
      return [
        { tone: "text", text: "" },
        { tone: "title", text: block.text.toUpperCase() },
      ];
    case "p":
      return [{ tone: "text", text: block.text }];
    case "pre":
      return block.text.split("\n").map((text) => ({ tone: "cmd" as const, text }));
    case "ul":
      return block.items.map((item) => ({ tone: "text" as const, text: `  · ${item}` }));
    case "note":
      return [{ tone: "warn", text: block.tone === "warn" ? `! ${block.text}` : `* ${block.text}` }];
    case "cmds":
      return block.items.flatMap((item) => [
        { tone: "cmd" as const, text: `$ ${item.cmd}` },
        { tone: "dim" as const, text: `  ${item.desc}` },
      ]);
    case "kv":
      return block.rows.map((row) => ({ tone: "text" as const, text: `${row.k.padEnd(16)} ${row.v}` }));
    case "ext":
      return [{ tone: "dim", text: `${block.label}: ${block.href}` }];
  }
}

function list(cwd: Cwd): OutLine[] {
  if (cwd.kind === "page") {
    return [{ tone: "text", text: "man" }];
  }
  if (cwd.id === "home") {
    return [{ tone: "text", text: "fundamentos/  sistema/  distros/" }];
  }
  const names = pagesIn(cwd.id)
    .map((page) => page.id)
    .join("  ");
  return [{ tone: "text", text: names }];
}

export function runCommand(raw: string, cwd: Cwd, ctx: { pageId: string; notes: { pageId: string; text: string }[] }): ShellResult {
  const line = raw.trim();
  if (!line) return { lines: [], cwd };
  if (line.includes("|")) {
    return {
      cwd,
      lines: [
        {
          tone: "warn",
          text: "aquí no hay tuberías. en una shell de verdad, | une la salida de una orden con la entrada de otra. mira la página texto.",
        },
      ],
    };
  }

  const parts = line.split(/\s+/);
  const cmd = parts[0] ?? "";
  const args = parts.slice(1);
  const lower = cmd.toLowerCase();

  if (lower === "sudo") {
    return {
      cwd,
      lines: [
        {
          tone: "warn",
          text: "aquí no hay root. en tu máquina, sudo ejecuta una orden como administrador. mira permisos.",
        },
      ],
    };
  }

  if (lower === "rm") {
    return {
      cwd,
      lines: [
        {
          tone: "warn",
          text: "esto no es tu disco. en uno de verdad, rm no pregunta y no hay papelera.",
        },
      ],
    };
  }

  if (lower === "help" || lower === "ayuda") {
    return {
      cwd,
      lines: [
        { tone: "title", text: "órdenes de este lector" },
        { tone: "cmd", text: "ls                 listar el directorio" },
        { tone: "cmd", text: "cd ruta            entrar a fundamentos, sistema, distros o una página" },
        { tone: "cmd", text: "cat [página]       volcar una página" },
        { tone: "cmd", text: "man tema           abrir el manual de un tema" },
        { tone: "cmd", text: "pwd                ruta de este lector" },
        { tone: "cmd", text: "buscar texto       buscar en el manual" },
        { tone: "cmd", text: "nota texto         guardar una nota en la página actual" },
        { tone: "cmd", text: "notas              listar notas" },
        { tone: "cmd", text: "gui                volver al escritorio" },
        { tone: "cmd", text: "clear              limpiar" },
        { tone: "dim", text: "whoami, uname, date y echo también responden." },
      ],
    };
  }

  if (lower === "clear") return { cwd, lines: [], effect: { type: "clear" } };
  if (lower === "gui" || lower === "escritorio") return { cwd, lines: [], effect: { type: "gui" } };

  if (lower === "pwd") return { cwd, lines: [{ tone: "text", text: cwdPath(cwd) }] };
  if (lower === "whoami") return { cwd, lines: [{ tone: "text", text: "meow" }] };
  if (lower === "hostname") return { cwd, lines: [{ tone: "text", text: "manual" }] };
  if (lower === "uname") {
    return { cwd, lines: [{ tone: "text", text: "Meow Terminal 1.0 estudio Linux manual x86_64" }] };
  }
  if (lower === "date") {
    return {
      cwd,
      lines: [{ tone: "text", text: new Date().toLocaleString("es-MX", { hour12: false }) }],
    };
  }
  if (lower === "echo") return { cwd, lines: [{ tone: "text", text: args.join(" ") }] };
  if (lower === "ls") return { cwd, lines: list(cwd) };

  if (lower === "cd") {
    const target = walk(cwd, args.join(" ") || "~");
    if ("error" in target) return { cwd, lines: [{ tone: "warn", text: target.error }] };
    const effect = target.kind === "page" ? ({ type: "page", id: target.id } as const) : undefined;
    return { cwd: target, lines: [], effect };
  }

  if (lower === "cat") {
    if (args.length === 0 || args[0] === "man") {
      if (cwd.kind !== "page") return { cwd, lines: [{ tone: "warn", text: "es un directorio. cd a una página o usa cat tema." }] };
      const page = getPage(cwd.id);
      return page ? { cwd, lines: pageLines(page) } : { cwd, lines: [{ tone: "warn", text: "página perdida." }] };
    }
    const target = walk(cwd, args.join(" "));
    if ("error" in target) return { cwd, lines: [{ tone: "warn", text: target.error }] };
    if (target.kind !== "page") return { cwd, lines: [{ tone: "warn", text: "es un directorio." }] };
    const page = getPage(target.id);
    return page
      ? { cwd, lines: pageLines(page), effect: { type: "page", id: page.id } }
      : { cwd, lines: [{ tone: "warn", text: "no está." }] };
  }

  if (lower === "man") {
    const topic = args.join(" ");
    if (!topic) {
      const current = getPage(ctx.pageId);
      return current
        ? { cwd, lines: pageLines(current) }
        : { cwd, lines: [{ tone: "warn", text: "uso: man tema" }] };
    }
    if (topic.startsWith("-k") || topic === "apropos") {
      const q = args[0] === "-k" ? args.slice(1).join(" ") : "";
      return { cwd, lines: searchLines(q) };
    }
    const id = resolvePageId(topic);
    const page = id ? getPage(id) : undefined;
    if (!page) return { cwd, lines: [{ tone: "warn", text: `no hay manual para «${topic}». prueba buscar.` }] };
    return { cwd, lines: pageLines(page), effect: { type: "page", id: page.id } };
  }

  if (lower === "buscar" || lower === "search") {
    return { cwd, lines: searchLines(args.join(" ")) };
  }

  if (lower === "nota") {
    const text = args.join(" ").trim();
    if (!text) return { cwd, lines: [{ tone: "warn", text: "uso: nota lo que quieras recordar" }] };
    if (text.length > 2000) return { cwd, lines: [{ tone: "warn", text: "máximo 2000 caracteres." }] };
    const pageId = cwd.kind === "page" ? cwd.id : ctx.pageId;
    return {
      cwd,
      lines: [{ tone: "text", text: `nota guardada en ${pageId}.` }],
      effect: { type: "note", pageId, text },
    };
  }

  if (lower === "notas") {
    const scoped = cwd.kind === "page" ? ctx.notes.filter((note) => note.pageId === cwd.id) : ctx.notes;
    if (scoped.length === 0) return { cwd, lines: [{ tone: "dim", text: "no hay notas aquí." }] };
    return {
      cwd,
      lines: scoped.slice(0, 30).map((note) => ({ tone: "text" as const, text: `[${note.pageId}] ${note.text}` })),
    };
  }

  if (["pacman", "apt", "dnf", "zypper", "apk", "systemctl", "chmod", "chown"].includes(lower)) {
    return {
      cwd,
      lines: [
        {
          tone: "warn",
          text: `${lower} no se ejecuta en este lector. abre man paquetes o man permisos, y cópialo en tu máquina.`,
        },
      ],
    };
  }

  return {
    cwd,
    lines: [{ tone: "warn", text: `orden no encontrada: ${cmd}. escribe help.` }],
  };
}

function searchLines(query: string): OutLine[] {
  const q = norm(query);
  if (!q) return [{ tone: "warn", text: "uso: buscar palabra" }];
  const hits = searchManual(q);
  if (hits.length === 0) return [{ tone: "dim", text: "nada coincide." }];
  return hits.map((hit) => ({ tone: "text" as const, text: `${hit.id.padEnd(12)} ${hit.snippet}` }));
}
