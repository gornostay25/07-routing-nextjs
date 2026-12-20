import { QueryClient } from "@tanstack/react-query";
import { cache } from "react";

const getClient = cache(() => new QueryClient());

export default function getQueryClient() {
  return getClient();
}
