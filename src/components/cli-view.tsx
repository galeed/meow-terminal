import { useEffect, useRef, useState } from "react";
import { cwdPath, runCommand, type Cwd, type OutLine } from "@/lib/shell";
import { openPage } from "@/lib/navigate";
import { useMeow } from "@/lib/store";

const INTRO: OutLine[] = [
  { tone: "title", text: "MEOW TERMINAL  ·  manual de Linux" },
  { tone: "text", text: "Lector de estudio. No ejecuta órdenes en tu máquina." },
  { tone: "dim", text: "escribe help · man linux · ls · cd distros" },
  { tone: "text", text: "" },
];

export function CliView({ cwd, setCwd }: { cwd: Cwd; setCwd: (cwd: Cwd) => void }) {
  const pageId = useMeow((state) => state.pageId);
  const notes = useMeow((state) => state.notes);
  const setMode = useMeow((state) => state.setMode);
  const addNote = useMeow((state) => state.addNote);
  const [lines, setLines] = useState<OutLine[]>(INTRO);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const history = useRef<string[]>([]);
  const cursor = useRef(-1);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  function submit(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    history.current.push(trimmed);
    cursor.current = -1;
    const result = runCommand(trimmed, cwd, { pageId, notes });
    if (result.effect?.type === "clear") {
      setLines([]);
    } else {
      setLines((prev) => [
        ...prev,
        { tone: "cmd", text: `${cwdPath(cwd)}$ ${trimmed}` },
        ...result.lines,
        { tone: "text", text: "" },
      ]);
    }
    setCwd(result.cwd);
    if (result.effect?.type === "page") openPage(result.effect.id);
    if (result.effect?.type === "note") addNote(result.effect.pageId, result.effect.text);
    if (result.effect?.type === "gui") setMode("gui");
    setValue("");
  }

  return (
    <section className="cli" aria-label="Terminal del manual">
      <div className="cli-log">
        {lines.map((line, index) => (
          <div key={`${index}-${line.text.slice(0, 12)}`} className={`cli-line ${line.tone}`}>
            {line.text || " "}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form
        className="cli-form"
        onSubmit={(event) => {
          event.preventDefault();
          submit(value);
        }}
      >
        <span className="cli-prompt">
          <span className="text-primary">meow@manual</span>
          <span className="text-muted">:{cwdPath(cwd)}</span>
          <span>$</span>
        </span>
        <label className="sr" htmlFor="orden">
          Orden
        </label>
        <input
          id="orden"
          ref={inputRef}
          value={value}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "ArrowUp") {
              event.preventDefault();
              if (history.current.length === 0) return;
              const next = cursor.current < 0 ? history.current.length - 1 : Math.max(0, cursor.current - 1);
              cursor.current = next;
              setValue(history.current[next] ?? "");
            } else if (event.key === "ArrowDown") {
              event.preventDefault();
              if (cursor.current < 0) return;
              const next = cursor.current + 1;
              if (next >= history.current.length) {
                cursor.current = -1;
                setValue("");
              } else {
                cursor.current = next;
                setValue(history.current[next] ?? "");
              }
            }
          }}
        />
      </form>
    </section>
  );
}
