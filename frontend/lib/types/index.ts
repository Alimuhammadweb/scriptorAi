export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

export interface Book {
  id: string;
  userId: string;
  title: string;
  description?: string;
  genre?: string;
  coverImage?: string;
  totalWords: number;
  chapterCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Chapter {
  id: string;
  bookId: string;
  title: string;
  content: string;
  order: number;
  wordCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Draft {
  id: string;
  chapterId: string;
  content: string;
  savedAt: string;
}

export type AiAction =
  | "continue_writing"
  | "fix_grammar"
  | "improve_style"
  | "rewrite_professionally"
  | "generate_book_title"
  | "generate_chapter_title"
  | "create_description"
  | "summarize_chapter"
  | "translate_text"
  | "generate_ideas";

export interface AiHistoryEntry {
  id: string;
  userId: string;
  action: AiAction;
  prompt: string;
  response: string;
  createdAt: string;
}

export interface ExportHistoryEntry {
  id: string;
  bookId: string;
  fileUrl: string;
  format: "pdf";
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface DashboardStats {
  totalBooks: number;
  totalWords: number;
  recentBooks: Book[];
  wordsThisWeek: number;
}
