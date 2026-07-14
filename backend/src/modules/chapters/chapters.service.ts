import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { Chapter, ChapterDocument } from "./schemas/chapter.schema";
import { Book, BookDocument } from "../books/schemas/book.schema";
import { CreateChapterDto } from "./dto/create-chapter.dto";
import { UpdateChapterDto } from "./dto/update-chapter.dto";
import { countWords } from "../../common/utils/word-count.util";
import { BooksService } from "../books/books.service";

export interface ChapterResponse {
  id: string;
  bookId: string;
  title: string;
  content: string;
  order: number;
  wordCount: number;
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class ChaptersService {
  constructor(
    @InjectModel(Chapter.name) private chapterModel: Model<ChapterDocument>,
    @InjectModel(Book.name) private bookModel: Model<BookDocument>,
    private readonly booksService: BooksService
  ) {}

  private async assertBookOwnership(bookId: string, userId: string): Promise<BookDocument> {
    if (!Types.ObjectId.isValid(bookId)) throw new NotFoundException("Book not found");
    const book = await this.bookModel.findById(bookId);
    if (!book) throw new NotFoundException("Book not found");
    if (book.userId.toString() !== userId) {
      throw new ForbiddenException("You do not have access to this book");
    }
    return book;
  }

  async findAll(bookId: string, userId: string): Promise<ChapterResponse[]> {
    await this.assertBookOwnership(bookId, userId);
    const chapters = await this.chapterModel.find({ bookId }).sort({ order: 1 });
    return chapters.map((c) => this.toResponse(c));
  }

  async create(bookId: string, userId: string, dto: CreateChapterDto): Promise<ChapterResponse> {
    const book = await this.assertBookOwnership(bookId, userId);
    const lastChapter = await this.chapterModel
      .findOne({ bookId: book._id })
      .sort({ order: -1 });
    const order = lastChapter ? lastChapter.order + 1 : 0;

    const chapter = await this.chapterModel.create({
      bookId: book._id,
      title: dto.title,
      content: "",
      order,
      wordCount: 0,
    });
    return this.toResponse(chapter);
  }

  async update(
    bookId: string,
    chapterId: string,
    userId: string,
    dto: UpdateChapterDto
  ): Promise<ChapterResponse> {
    const book = await this.assertBookOwnership(bookId, userId);
    if (!Types.ObjectId.isValid(chapterId)) throw new NotFoundException("Chapter not found");

    const chapter = await this.chapterModel.findOne({ _id: chapterId, bookId: book._id });
    if (!chapter) throw new NotFoundException("Chapter not found");

    if (dto.title !== undefined) chapter.title = dto.title;
    if (dto.order !== undefined) chapter.order = dto.order;
    if (dto.content !== undefined) {
      chapter.content = dto.content;
      chapter.wordCount = countWords(dto.content);
    }
    await chapter.save();

    if (dto.content !== undefined) {
      await this.booksService.recalculateTotalWords(book._id);
    }

    return this.toResponse(chapter);
  }

  async remove(bookId: string, chapterId: string, userId: string): Promise<void> {
    const book = await this.assertBookOwnership(bookId, userId);
    if (!Types.ObjectId.isValid(chapterId)) throw new NotFoundException("Chapter not found");

    const result = await this.chapterModel.findOneAndDelete({
      _id: chapterId,
      bookId: book._id,
    });
    if (!result) throw new NotFoundException("Chapter not found");

    await this.booksService.recalculateTotalWords(book._id);
  }

  toResponse(chapter: ChapterDocument): ChapterResponse {
    return {
      id: chapter._id.toString(),
      bookId: chapter.bookId.toString(),
      title: chapter.title,
      content: chapter.content,
      order: chapter.order,
      wordCount: chapter.wordCount,
      createdAt: (chapter.createdAt ?? new Date()).toISOString(),
      updatedAt: (chapter.updatedAt ?? new Date()).toISOString(),
    };
  }
}
