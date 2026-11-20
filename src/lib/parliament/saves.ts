import type { Parliament } from "./types";

export interface SavedParliament {
  id: string;
  name: string;
  savedAt: number;
  data: Parliament;
}

export const SAVES_KEY = "parliament-simulator:saves:v1";

/** Insert a new save or overwrite an existing one (same id), newest first. */
export function putSave(list: SavedParliament[], save: SavedParliament): SavedParliament[] {
  return [save, ...list.filter((s) => s.id !== save.id)];
}

export function renameSave(list: SavedParliament[], id: string, name: string): SavedParliament[] {
  return list.map((s) => (s.id === id ? { ...s, name } : s));
}

export function removeSave(list: SavedParliament[], id: string): SavedParliament[] {
  return list.filter((s) => s.id !== id);
}

export function duplicateSave(list: SavedParliament[], id: string, newId: string, now: number): SavedParliament[] {
  const src = list.find((s) => s.id === id);
  if (!src) return list;
  return [{ ...src, id: newId, name: `${src.name} (copy)`, savedAt: now, data: structuredClone(src.data) }, ...list];
}
