import { Injectable, InternalServerErrorException, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { AiHistory, AiHistoryDocument } from "./schemas/ai-history.schema";
import { AiAction } from "./schemas/ai-action.type";
import { GenerateDto } from "./dto/generate.dto";

const SYSTEM_PROMPTS: Record<AiAction, (text: string, targetLanguage?: string) => string> = {
  continue_writing: (text) =>
    `You are a skilled fiction co-writer. Continue the following passage in the same voice, tone and tense. Write 2-4 new paragraphs only — do not repeat the original text.\n\nPassage:\n${text}`,
  fix_grammar: (text) =>
    `Correct all grammar, spelling and punctuation mistakes in the following text. Keep the author's voice and meaning intact. Return only the corrected text.\n\nText:\n${text}`,
  improve_style: (text) =>
    `Rewrite the following text to improve flow, word choice and sentence variety, while preserving the meaning and voice. Return only the rewritten text.\n\nText:\n${text}`,
  rewrite_professionally: (text) =>
    `Rewrite the following text in a polished, professional register suitable for publication. Return only the rewritten text.\n\nText:\n${text}`,
  generate_book_title: (text) =>
    `Suggest 5 compelling book titles based on the following description or excerpt. Return them as a plain numbered list, nothing else.\n\nContent:\n${text}`,
  generate_chapter_title: (text) =>
    `Suggest 5 chapter titles that fit the following chapter content. Return them as a plain numbered list, nothing else.\n\nContent:\n${text}`,
  create_description: (text) =>
    `Write a compelling back-cover style book description (120-180 words) based on the following content.\n\nContent:\n${text}`,
  summarize_chapter: (text) =>
    `Summarize the following chapter in 3-5 concise sentences, capturing key plot points.\n\nChapter:\n${text}`,
  translate_text: (text, targetLanguage) =>
    `Translate the following text into ${targetLanguage ?? "English"}. Preserve tone and meaning. Return only the translation.\n\nText:\n${text}`,
  generate_ideas: (text) =>
    `Based on the following context, brainstorm 5 creative ideas (plot twists, character beats, or scenes) the author could use next. Return them as a plain numbered list.\n\nContext:\n${text}`,
};

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private client: GoogleGenerativeAI | null = null;

  constructor(
    @InjectModel(AiHistory.name) private aiHistoryModel: Model<AiHistoryDocument>,
    private readonly config: ConfigService
  ) {
    const apiKey = this.config.get<string>("gemini.apiKey");
    if (apiKey) this.client = new GoogleGenerativeAI(apiKey);
  }

  async generate(userId: string, dto: GenerateDto): Promise<{ result: string }> {
    const promptBuilder = SYSTEM_PROMPTS[dto.action];
    const prompt = promptBuilder(dto.text, dto.targetLanguage);

    const result = await this.callGemini(prompt);

    await this.aiHistoryModel.create({
      userId: new Types.ObjectId(userId),
      action: dto.action,
      prompt: dto.text,
      response: result,
    });

    return { result };
  }

  private async callGemini(prompt: string): Promise<string> {
    if (!this.client) {
      this.logger.warn("GEMINI_API_KEY is not set — returning a placeholder response.");
      return "AI assistant is not configured yet. Set GEMINI_API_KEY in the backend .env to enable real responses.";
    }

    try {
      const model = this.client.getGenerativeModel({
        model: this.config.get<string>("gemini.model") ?? "gemini-2.0-flash",
      });
      const response = await model.generateContent(prompt);
      return response.response.text().trim();
    } catch (error) {
      this.logger.error("Gemini request failed", error as Error);
      throw new InternalServerErrorException("AI generation failed. Please try again.");
    }
  }
}
