import axios from "axios";
import type { NewNote, Note } from "@/types/note";
import { API_BASE, getAuthHeaders } from "./client";

export interface FetchNotesParams {
  page: number;
  perPage: number;
  search?: string;
  tag?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export async function fetchNotes(
  params: FetchNotesParams,
): Promise<FetchNotesResponse> {
  const { page, perPage, search, tag } = params;
  const { data } = await axios.get<FetchNotesResponse>(`${API_BASE}/notes`, {
    params: {
      page,
      perPage,
      ...(search ? { search } : {}),
      ...(tag ? { tag } : {}),
    },
    headers: getAuthHeaders(),
  });
  return data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await axios.get<Note>(`${API_BASE}/notes/${id}`, {
    headers: getAuthHeaders(),
  });
  return data;
}

export async function createNote(note: NewNote): Promise<Note> {
  const { data } = await axios.post<Note>(`${API_BASE}/notes`, note, {
    headers: getAuthHeaders(),
  });
  return data;
}

export async function deleteNote(id: string): Promise<Note> {
  const { data } = await axios.delete<Note>(`${API_BASE}/notes/${id}`, {
    headers: getAuthHeaders(),
  });
  return data;
}
