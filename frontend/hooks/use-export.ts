"use client";

import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";

export function useExportBook(bookId: string) {
  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post<{ fileUrl: string }>(`/exports/${bookId}`);
      return data;
    },
    onSuccess: (data) => {
      if (typeof window !== "undefined") window.open(data.fileUrl, "_blank");
    },
  });
}
