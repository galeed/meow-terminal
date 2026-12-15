import { useState, type FormEvent } from "react";
import { getPage } from "@/data";
import { openPage } from "@/lib/navigate";
import { useMeow } from "@/lib/store";

const when = new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short" });

export function NotesPanel({ pageId }: { pageId: string }) {
  const notes = useMeow((state) => state.notes);
  const draft = useMeow((state) => state.draft);
  const setDraft = useMeow((state) => state.setDraft);
  const addNote = useMeow((state) => state.addNote);
  const updateNote = useMeow((state) => state.updateNote);
  const removeNote = useMeow((state) => state.removeNote);
  const [all, setAll] = useState(false);
  const [error, setError] = useState("");

  const page = getPage(pageId);
  const visible = (all ? notes : notes.filter((note) => note.pageId === pageId)).slice().sort((a, b) => b.updatedAt - a.updatedAt);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const clean = draft.trim();
    if (!clean) return;
    if (clean.length > 2000) {
      setError("Máximo 2000 caracteres.");
      return;
    }
    const id = addNote(pageId, clean);
    if (!id) {
      setError("No se pudo guardar la nota.");
      return;
    }
    setDraft("");
    setError("");
  }

  return (
    <section className="notes" id="notas" aria-labelledby="notas-titulo">
      <h2 id="notas-titulo">Notas · {page?.title ?? pageId}</h2>
      <p className="empty-note">Se quedan en este navegador. Sirven para un comando, una duda o algo que quieras probar en tu máquina.</p>
      <form className="note-form" onSubmit={onSubmit}>
        <label className="sr" htmlFor="nota-draft">
          Nueva nota en {page?.title ?? "esta página"}
        </label>
        <textarea
          id="nota-draft"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          rows={3}
          maxLength={2000}
          placeholder="Anotar en esta página…"
        />
        <div className="form-actions">
          <button type="submit" className="btn">
            Guardar nota
          </button>
          <button type="button" className="btn" aria-pressed={all} onClick={() => setAll((value) => !value)}>
            {all ? "Solo esta página" : "Ver todas"}
          </button>
        </div>
        {error ? <p className="check">{error}</p> : <p className="check">{visible.length} en vista</p>}
      </form>
      {visible.length === 0 ? (
        <p className="empty-note">Todavía no hay notas aquí.</p>
      ) : (
        <ul className="note-list">
          {visible.map((note) => {
            const owner = getPage(note.pageId);
            return (
              <li key={note.id} className="note-card">
                <div className="note-meta">
                  <span>{when.format(note.updatedAt)}</span>
                  {all && owner ? (
                    <button type="button" className="text-btn" onClick={() => openPage(owner.id)}>
                      {owner.title}
                    </button>
                  ) : (
                    <button type="button" className="text-btn" onClick={() => removeNote(note.id)}>
                      Borrar
                    </button>
                  )}
                </div>
                <textarea
                  aria-label={`Nota del ${when.format(note.updatedAt)}`}
                  defaultValue={note.text}
                  key={`${note.id}-${note.updatedAt}`}
                  maxLength={2000}
                  onBlur={(event) => updateNote(note.id, event.target.value)}
                />
                {all ? (
                  <button type="button" className="text-btn" onClick={() => removeNote(note.id)}>
                    Borrar
                  </button>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
