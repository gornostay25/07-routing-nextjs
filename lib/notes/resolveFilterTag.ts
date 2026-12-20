import { NOTE_TAGS, type NoteTag } from "@/types/note";

/** Maps catch-all segment to API tag, or undefined for all notes. */
export function resolveFilterTag(
  tagSegments: string[] | undefined,
): NoteTag | undefined {
  const slug = tagSegments?.[0];
  if (!slug || slug === "all") {
    return undefined;
  }
  if (NOTE_TAGS.includes(slug as NoteTag)) {
    return slug as NoteTag;
  }
  return undefined;
}

export function isValidFilterPath(tagSegments: string[] | undefined): boolean {
  const slug = tagSegments?.[0];
  if (!slug || slug === "all") {
    return true;
  }
  return NOTE_TAGS.includes(slug as NoteTag);
}
