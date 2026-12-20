import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import getQueryClient from "@/lib/getQueryClient";
import { fetchNotes } from "@/lib/api";
import {
  isValidFilterPath,
  resolveFilterTag,
} from "@/lib/notes/resolveFilterTag";
import FilterNotesClient from "./Notes.client";

const PER_PAGE = 12;

type Props = {
  params: Promise<{ slug?: string[] }>;
};

async function FilterNotesWithPrefetch({ params }: Props) {
  const { slug: slugSegments } = await params;

  if (!slugSegments?.length) {
    redirect("/notes/filter/all");
  }

  if (!isValidFilterPath(slugSegments)) {
    notFound();
  }

  const filterTag = resolveFilterTag(slugSegments);
  const filterKey = filterTag ?? "all";
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", 1, "", filterKey],
    queryFn: () =>
      fetchNotes({
        page: 1,
        perPage: PER_PAGE,
        tag: filterTag,
      }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <FilterNotesClient />
    </HydrationBoundary>
  );
}

export default function FilterNotesPage({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading, please wait...</p>}>
      <FilterNotesWithPrefetch params={params} />
    </Suspense>
  );
}
