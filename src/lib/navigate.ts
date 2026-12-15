import { getPage } from "@/data";
import { useMeow } from "@/lib/store";

export function openPage(id: string) {
  if (!getPage(id)) return;
  useMeow.getState().setPage(id);
  const next = `#/${id}`;
  if (window.location.hash !== next) window.location.hash = next;
}
