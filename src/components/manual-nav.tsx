import { GROUPS, PAGES } from "@/data";
import { openPage } from "@/lib/navigate";
import { useMeow } from "@/lib/store";

export function ManualNav({ onPick }: { onPick?: () => void }) {
  const pageId = useMeow((state) => state.pageId);
  const notes = useMeow((state) => state.notes);

  return (
    <nav aria-label="Índice del manual">
      {GROUPS.map((group) => (
        <div key={group.id}>
          <p className="side-label">{group.label}</p>
          <ul className="nav-list">
            {PAGES.filter((page) => page.group === group.id).map((page) => {
              const count = notes.filter((note) => note.pageId === page.id).length;
              return (
                <li key={page.id}>
                  <button
                    type="button"
                    className="nav-btn"
                    aria-current={page.id === pageId ? "page" : undefined}
                    onClick={() => {
                      openPage(page.id);
                      onPick?.();
                    }}
                  >
                    <span>{page.title}</span>
                    {count > 0 ? <span className="badge">{count}</span> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
