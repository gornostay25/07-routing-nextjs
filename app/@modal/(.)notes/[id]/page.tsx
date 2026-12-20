import { Suspense } from "react";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import getQueryClient from "@/lib/getQueryClient";
import { fetchNoteById } from "@/lib/api";
import NotePreview from "@/components/NotePreview/NotePreview";
import NotePreviewModalClient from "./NotePreviewModal.client";

type Props = {
  params: Promise<{ id: string }>;
};

async function NotePreviewModalWithPrefetch({ params }: Props) {
  const { id } = await params;
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotePreviewModalClient>
        <NotePreview noteId={id} />
      </NotePreviewModalClient>
    </HydrationBoundary>
  );
}

export default function InterceptedNotePage({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading, please wait...</p>}>
      <NotePreviewModalWithPrefetch params={params} />
    </Suspense>
  );
}
