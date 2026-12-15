import { useState } from "react";
import { getPage } from "@/data";
import type { ManualPage } from "@/data/types";
import { openPage } from "@/lib/navigate";
import { useMeow } from "@/lib/store";

export function ManView({ page }: { page: ManualPage }) {
  const setDraft = useMeow((state) => state.setDraft);
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(key: string, cmd: string) {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(key);
      window.setTimeout(() => setCopied((current) => (current === key ? null : current)), 1400);
    } catch {
      setCopied(null);
    }
  }

  function annotate(cmd: string) {
    const current = useMeow.getState().draft.trim();
    const line = `$ ${cmd}`;
    setDraft(current ? `${current}\n${line}` : line);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("notas")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    window.setTimeout(() => document.getElementById("nota-draft")?.focus(), 50);
  }

  return (
    <article className="article">
      <header className="man-head">
        <span>
          {page.name}({page.section})
        </span>
        <span>Meow Terminal</span>
        <span>
          {page.name}({page.section})
        </span>
      </header>
      <div className="rule" />
      <h1 className="page-title">{page.title}</h1>
      <p className="blurb">{page.blurb}</p>
      <div className="prose">
        {page.blocks.map((block, index) => {
          if (block.kind === "h") return <h2 key={index}>{block.text}</h2>;
          if (block.kind === "p") return <p key={index}>{block.text}</p>;
          if (block.kind === "pre") {
            return (
              <pre key={index} className="ascii">
                {block.text}
              </pre>
            );
          }
          if (block.kind === "ul") {
            return (
              <ul key={index}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          }
          if (block.kind === "note") {
            return (
              <aside key={index} className={block.tone === "warn" ? "callout warn" : "callout"}>
                <strong>{block.tone === "warn" ? "Cuidado" : "Nota"}</strong>
                {block.text}
              </aside>
            );
          }
          if (block.kind === "kv") {
            return (
              <dl key={index} className="kv">
                {block.rows.map((row) => (
                  <div key={row.k}>
                    <dt>{row.k}</dt>
                    <dd>{row.v}</dd>
                  </div>
                ))}
              </dl>
            );
          }
          if (block.kind === "ext") {
            return (
              <a key={index} className="ext" href={block.href} target="_blank" rel="noreferrer">
                {block.label} ↗
              </a>
            );
          }
          return (
            <div key={index} className="cmd-list">
              {block.items.map((item, cmdIndex) => {
                const key = `${index}-${cmdIndex}`;
                return (
                  <div key={key} className="cmd-row">
                    <p className="cmd-code">$ {item.cmd}</p>
                    <p className="cmd-desc">{item.desc}</p>
                    <div className="cmd-actions">
                      <button type="button" className="mini" onClick={() => void copy(key, item.cmd)}>
                        {copied === key ? "Listo" : "Copiar"}
                      </button>
                      <button type="button" className="mini" onClick={() => annotate(item.cmd)}>
                        Anotar
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      {page.related.length > 0 ? (
        <div className="related" aria-label="Páginas relacionadas">
          {page.related.map((id) => {
            const related = getPage(id);
            if (!related) return null;
            return (
              <button key={id} type="button" className="btn" onClick={() => openPage(id)}>
                {related.title}
              </button>
            );
          })}
        </div>
      ) : null}
    </article>
  );
}
