"use client";

import { useForm } from "react-hook-form";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateBook } from "@/hooks/use-books";
import { useRouter } from "next/navigation";

interface FormValues {
  title: string;
  genre: string;
  description: string;
}

export function NewBookDialog({ onClose }: { onClose: () => void }) {
  const createBook = useCreateBook();
  const router = useRouter();
  const { register, handleSubmit } = useForm<FormValues>();

  const onSubmit = (values: FormValues) => {
    createBook.mutate(
      { title: values.title || "Untitled book", genre: values.genre, description: values.description },
      {
        onSuccess: (book) => {
          onClose();
          router.push(`/books/${book.id}`);
        },
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-md border border-ink-100 bg-white p-6 shadow-soft dark:bg-canvas-panel dark:border-canvas-border">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-medium">New book</h2>
          <button onClick={onClose} aria-label="Close" className="text-ink-900/40 hover:text-ink-900 dark:text-white/40">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" placeholder="The name of your book" {...register("title")} />
          </div>
          <div>
            <Label htmlFor="genre">Genre</Label>
            <Input id="genre" placeholder="e.g. Literary fiction" {...register("genre")} />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Input id="description" placeholder="One line about the book" {...register("description")} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit" loading={createBook.isPending}>Create book</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
