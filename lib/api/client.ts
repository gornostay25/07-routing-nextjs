export const API_BASE = "https://notehub-public.goit.study/api";

export function getAuthHeaders() {
  return {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  };
}
