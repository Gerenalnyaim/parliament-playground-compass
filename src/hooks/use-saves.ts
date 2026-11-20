import { useCallback, useEffect, useState } from "react";

import { uid } from "@/lib/parliament/names";
import {
  SAVES_KEY,
  duplicateSave,
  putSave,
  removeSave,
  renameSave,
  type SavedParliament,
} from "@/lib/parliament/saves";
import type { Parliament } from "@/lib/parliament/types";

const CURRENT_KEY = "parliament-simulator:current-save";

/** Many named parliaments kept in this browser. */
export function useSaves() {
  const [saves, setSaves] = useState<SavedParliament[]>([]);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSaves(parsed.filter((s) => s && s.id && s.data));
      }
      setCurrentId(localStorage.getItem(CURRENT_KEY));
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  const persist = useCallback((next: SavedParliament[]) => {
    setSaves(next);
    try {
      localStorage.setItem(SAVES_KEY, JSON.stringify(next));
      return true;
    } catch {
      return false;
    }
  }, []);

  const select = useCallback((id: string | null) => {
    setCurrentId(id);
    if (id) localStorage.setItem(CURRENT_KEY, id);
    else localStorage.removeItem(CURRENT_KEY);
  }, []);

  /** Save as a new entry (no id) or overwrite an existing one. Returns false when storage is full. */
  const save = useCallback(
    (data: Parliament, name: string, id?: string) => {
      const entry: SavedParliament = { id: id ?? uid(), name: name.trim() || data.name, savedAt: Date.now(), data };
      const ok = persist(putSave(saves, entry));
      if (ok) select(entry.id);
      return ok;
    },
    [saves, persist, select],
  );

  return {
    saves,
    ready,
    currentId,
    current: saves.find((s) => s.id === currentId) ?? null,
    select,
    save,
    rename: (id: string, name: string) => persist(renameSave(saves, id, name)),
    remove: (id: string) => {
      persist(removeSave(saves, id));
      if (id === currentId) select(null);
    },
    duplicate: (id: string) => persist(duplicateSave(saves, id, uid(), Date.now())),
  };
}

export type SavesStore = ReturnType<typeof useSaves>;
