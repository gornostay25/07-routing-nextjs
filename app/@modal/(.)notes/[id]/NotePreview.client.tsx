"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import Modal from "@/components/Modal/Modal";

interface NotePreviewModalClientProps {
  children: ReactNode;
}

export default function NotePreviewModalClient({
  children,
}: NotePreviewModalClientProps) {
  const router = useRouter();

  return <Modal onClose={() => router.back()}>{children}</Modal>;
}
