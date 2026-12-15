import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { dirForGroup, getPage } from "@/data";
import { CatMark } from "@/components/cat-mark";
import { CliView } from "@/components/cli-view";
import { ManView } from "@/components/man-view";
import { ManualNav } from "@/components/manual-nav";
import { NotesPanel } from "@/components/notes-panel";
import { SearchDialog } from "@/components/search-dialog";
import { useMeow } from "@/lib/store";
import { cwdPath, type Cwd } from "@/lib/shell";

export function AppShell() {
  const pageId = useMeow((state) => state.pageId);
  const mode = useMeow((state) => state.mode);
  const setMode = useMeow((state) => state.setMode);
  const [navOpen, setNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cwd, setCwd] = useState<Cwd>({ kind: "dir", id: "home" });
  const page = getPage(pageId) ?? getPage("inicio");

  useEffect(() => {
    let cancel = false;
    void (async () => {
      await useMeow.persist.rehydrate();
      if (cancel) return;
      const hash = window.location.hash.replace(/^#\/?/, "");
      if (hash && getPage(hash)) {
        useMeow.getState().setPage(hash);
        return;
      }
      if (!getPage(useMeow.getState().pageId)) useMeow.getState().setPage("inicio");
    })();
    const onHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, "");
      if (hash && getPage(hash)) useMeow.getState().setPage(hash);
    };
    window.addEventListener("hashchange", onHash);
    return () => {
      cancel = true;
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || Boolean(target?.isContentEditable);
      if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function enterCli() {
    if (page) setCwd({ kind: "page", id: page.id });
    setMode("cli");
  }

  const where =
    mode === "cli" ? cwdPath(cwd) : page ? `~/${dirForGroup(page.group)}/${page.id}` : "~";

  return (
    <div className="shell">
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <header className="topbar">
        <button type="button" className="icon-btn menu-btn" aria-label="Abrir índice" onClick={() => setNavOpen(true)}>
          <MenuIcon />
        </button>
        <CatMark className="text-primary" />
        <div className="brand">
          <strong>Meow Terminal</strong>
          <span>manual de linux</span>
        </div>
        <p className="pathline">
          <span className="text-primary">meow@manual</span>
          <span>:{where}</span>
        </p>
        <div className="top-actions">
          <button type="button" className="icon-btn" aria-label="Buscar" onClick={() => setSearchOpen(true)}>
            <SearchIcon />
          </button>
          <div className="mode-switch" role="group" aria-label="Modo de lectura">
            <button type="button" className="btn" aria-pressed={mode === "gui"} onClick={() => setMode("gui")}>
              <span className="mode-short">Doc</span>
              <span className="mode-long">Escritorio</span>
            </button>
            <button type="button" className="btn" aria-pressed={mode === "cli"} onClick={enterCli}>
              <span className="mode-short">TTY</span>
              <span className="mode-long">Terminal</span>
            </button>
          </div>
        </div>
      </header>

      <div className="workspace">
        <aside className="sidebar">
          <ManualNav />
        </aside>
        <div className="stage" id="contenido">
          {mode === "gui" && page ? (
            <div className="reader">
              <ManView page={page} />
              <NotesPanel pageId={page.id} />
            </div>
          ) : (
            <CliView cwd={cwd} setCwd={setCwd} />
          )}
        </div>
      </div>

      <Dialog.Root open={navOpen} onOpenChange={setNavOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="overlay" />
          <Dialog.Content className="drawer">
            <Dialog.Title className="side-label">Índice</Dialog.Title>
            <Dialog.Description className="sr">Páginas del manual</Dialog.Description>
            <ManualNav onPick={() => setNavOpen(false)} />
            <Dialog.Close className="btn drawer-close">Cerrar</Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M2 4h14M2 9h14M2 14h14" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="8" cy="8" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11.5 11.5 L15 15" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
