import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { Book, BookDocument } from "./schemas/book.schema";
import { Chapter, ChapterDocument } from "../chapters/schemas/chapter.schema";
import { CreateBookDto } from "./dto/create-book.dto";
import { UpdateBookDto } from "./dto/update-book.dto";
import { UploadsService } from "../uploads/uploads.service";

export interface BookResponse {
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

@Injectable()
export class BooksService {
  constructor(
    @InjectModel(Book.name) private bookModel: Model<BookDocument>,
    @InjectModel(Chapter.name) private chapterModel: Model<ChapterDocument>,
    private readonly uploadsService: UploadsService
  ) {}

  private async assertOwnership(bookId: string, userId: string): Promise<BookDocument> {
    if (!Types.ObjectId.isValid(bookId)) throw new NotFoundException("Book not found");
    const book = await this.bookModel.findById(bookId);
    if (!book) throw new NotFoundException("Book not found");
    if (book.userId.toString() !== userId) {
      throw new ForbiddenException("You do not have access to this book");
    }
    return book;
  }

  async findAllForUser(userId: string): Promise<BookResponse[]> {
    const books = await this.bookModel.find({ userId }).sort({ updatedAt: -1 });
    const counts = await this.chapterCountsForBooks(books.map((b) => b._id));
    return books.map((b) => this.toResponse(b, counts.get(b._id.toString())));
  }

  async findOneForUser(bookId: string, userId: string): Promise<BookResponse> {
    const book = await this.assertOwnership(bookId, userId);
    const chapterCount = await this.chapterModel.countDocuments({ bookId: book._id });
    return this.toResponse(book, chapterCount);
  }

  async create(userId: string, dto: CreateBookDto): Promise<BookResponse> {
    const book = await this.bookModel.create({
      ...dto,
      userId: new Types.ObjectId(userId),
      totalWords: 0,
    });
    return this.toResponse(book, 0);
  }

  async update(bookId: string, userId: string, dto: UpdateBookDto): Promise<BookResponse> {
    const book = await this.assertOwnership(bookId, userId);
    Object.assign(book, dto);
    await book.save();
    const chapterCount = await this.chapterModel.countDocuments({ bookId: book._id });
    return this.toResponse(book, chapterCount);
  }

  async setCover(bookId: string, userId: string, fileId: Types.ObjectId): Promise<BookResponse> {
    const book = await this.assertOwnership(bookId, userId);
    const previous = book.coverImageFileId;
    book.coverImageFileId = fileId;
    await book.save();
    if (previous) await this.uploadsService.deleteFile(previous.toString());
    const chapterCount = await this.chapterModel.countDocuments({ bookId: book._id });
    return this.toResponse(book, chapterCount);
  }

  async remove(bookId: string, userId: string): Promise<void> {
    const book = await this.assertOwnership(bookId, userId);
    await this.chapterModel.deleteMany({ bookId: book._id });
    if (book.coverImageFileId) await this.uploadsService.deleteFile(book.coverImageFileId.toString());
    await book.deleteOne();
  }

  async duplicate(bookId: string, userId: string): Promise<BookResponse> {
    const original = await this.assertOwnership(bookId, userId);
    const chapters = await this.chapterModel.find({ bookId: original._id }).sort({ order: 1 });

    const copy = await this.bookModel.create({
      userId: original.userId,
      title: `${original.title} (copy)`,
      description: original.description,
      genre: original.genre,
      totalWords: original.totalWords,
    });

    if (chapters.length) {
      await this.chapterModel.insertMany(
        chapters.map((c) => ({
          bookId: copy._id,
          title: c.title,
          content: c.content,
          order: c.order,
          wordCount: c.wordCount,
        }))
      );
    }

    return this.toResponse(copy, chapters.length);
  }

  async recalculateTotalWords(bookId: Types.ObjectId): Promise<void> {
    const chapters = await this.chapterModel.find({ bookId }, { wordCount: 1 });
    const totalWords = chapters.reduce((sum, c) => sum + (c.wordCount ?? 0), 0);
    await this.bookModel.findByIdAndUpdate(bookId, { totalWords });
  }

  async statsForUser(userId: string) {
    const books = await this.bookModel.find({ userId }).sort({ updatedAt: -1 });
    const totalBooks = books.length;
    const totalWords = books.reduce((sum, b) => sum + (b.totalWords ?? 0), 0);

    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentChapters = await this.chapterModel.find({
      bookId: { $in: books.map((b) => b._id) },
      updatedAt: { $gte: oneWeekAgo },
    });
    const wordsThisWeek = recentChapters.reduce((sum, c) => sum + (c.wordCount ?? 0), 0);

    const counts = await this.chapterCountsForBooks(books.slice(0, 5).map((b) => b._id));
    const recentBooks = books
      .slice(0, 5)
      .map((b) => this.toResponse(b, counts.get(b._id.toString())));

    return { totalBooks, totalWords, recentBooks, wordsThisWeek };
  }

  private async chapterCountsForBooks(bookIds: Types.ObjectId[]): Promise<Map<string, number>> {
    if (!bookIds.length) return new Map();
    const rows = await this.chapterModel.aggregate([
      { $match: { bookId: { $in: bookIds } } },
      { $group: { _id: "$bookId", count: { $sum: 1 } } },
    ]);
    return new Map(rows.map((r) => [r._id.toString(), r.count as number]));
  }

  toResponse(book: BookDocument, chapterCount?: number): BookResponse {
    return {
      id: book._id.toString(),
      userId: book.userId.toString(),
      title: book.title,
      description: book.description,
      genre: book.genre,
      coverImage: book.coverImageFileId
        ? `/api/uploads/${book.coverImageFileId.toString()}`
        : undefined,
      totalWords: book.totalWords ?? 0,
      chapterCount,
      createdAt: (book.createdAt ?? new Date()).toISOString(),
      updatedAt: (book.updatedAt ?? new Date()).toISOString(),
    };
  }
}
