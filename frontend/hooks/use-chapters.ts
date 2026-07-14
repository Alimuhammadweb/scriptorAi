"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Chapter } from "@/lib/types";

export function useChapters(bookId: string) {
  return useQuery({
    queryKey: ["books", bookId, "chapters"],
    queryFn: async () => {
      const { data } = await api.get<Chapter[]>(`/books/${bookId}/chapters`);
      return data;
    },
    enabled: Boolean(bookId),
  });
}

export function useCreateChapter(bookId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (title: string) => {
      const { data } = await api.post<Chapter>(`/books/${bookId}/chapters`, { title });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books", bookId, "chapters"] });
    },
  });
}

export function useUpdateChapter(bookId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      chapterId,
      ...payload
    }: { chapterId: string; title?: string; content?: string }) => {
      const { data } = await api.patch<Chapter>(
        `/books/${bookId}/chapters/${chapterId}`,
        payload
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books", bookId, "chapters"] });
    },
  });
}

export function useDeleteChapter(bookId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (chapterId: string) => {
      await api.delete(`/books/${bookId}/chapters/${chapterId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books", bookId, "chapters"] });
    },
  });
}
