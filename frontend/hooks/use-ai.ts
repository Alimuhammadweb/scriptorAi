"use client";

import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { AiAction } from "@/lib/types";

interface AiRequest {
  action: AiAction;
  text: string;
  targetLanguage?: string;
}

interface AiResponse {
  result: string;
}

export function useAiAssist() {
  return useMutation({
    mutationFn: async (payload: AiRequest) => {
      const { data } = await api.post<AiResponse>("/ai/generate", payload);
      return data.result;
    },
  });
}
