import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useMemo, useState } from "react";
import { searchManual } from "@/data";
import { openPage } from "@/lib/navigate";

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const hits = useMemo(() => searchManual(query), [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  function choose(id: string) {
    openPage(id);
    onOpenChange(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content
          className="palette"
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActive((value) => Math.min(value + 1, Math.max(hits.length - 1, 0)));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((value) => Math.max(value - 1, 0));
            } else if (event.key === "Enter" && hits[active]) {
              event.preventDefault();
              choose(hits[active].id);
            }
          }}
        >
          <Dialog.Title className="sr">Buscar en el manual</Dialog.Title>
          <Dialog.Description className="sr">Escribe un comando, una distro o un tema.</Dialog.Description>
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar: apt, wayland, permisos…"
            aria-label="Buscar en el manual"
          />
          <ul className="hit-list">
            {hits.length === 0 ? (
              <li className="empty-note">Nada coincide. Prueba con apt, wayland o permisos.</li>
            ) : (
              hits.map((hit, index) => (
                <li key={hit.id}>
                  <button
                    type="button"
                    className="hit"
                    data-active={index === active}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => choose(hit.id)}
                  >
                    <small>
                      {hit.name}({hit.section})
                    </small>
                    <strong>{hit.title}</strong>
                    <span>{hit.snippet}</span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
