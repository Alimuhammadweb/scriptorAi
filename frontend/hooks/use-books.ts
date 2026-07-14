"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Book, DashboardStats } from "@/lib/types";

export function useBooks() {
  return useQuery({
    queryKey: ["books"],
    queryFn: async () => {
      const { data } = await api.get<Book[]>("/books");
      return data;
    },
  });
}

export function useBook(bookId: string) {
  return useQuery({
    queryKey: ["books", bookId],
    queryFn: async () => {
      const { data } = await api.get<Book>(`/books/${bookId}`);
      return data;
    },
    enabled: Boolean(bookId),
  });
}

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      const { data } = await api.get<DashboardStats>("/books/stats");
      return data;
    },
  });
}

interface CreateBookInput {
  title: string;
  description?: string;
  genre?: string;
}

export function useCreateBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateBookInput) => {
      const { data } = await api.post<Book>("/books", input);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
}

export function useUpdateBook(bookId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<CreateBookInput>) => {
      const { data } = await api.patch<Book>(`/books/${bookId}`, payload);
      return data;
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(["books", bookId], updated);
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
  });
}

export function useDeleteBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (bookId: string) => {
      await api.delete(`/books/${bookId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
  });
}

export function useDuplicateBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (bookId: string) => {
      const { data } = await api.post<Book>(`/books/${bookId}/duplicate`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
  });
}
