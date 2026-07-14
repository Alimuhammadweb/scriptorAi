import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import PDFDocument from "pdfkit";
import { ExportHistory, ExportHistoryDocument } from "./schemas/export-history.schema";
import { Book, BookDocument } from "../books/schemas/book.schema";
import { Chapter, ChapterDocument } from "../chapters/schemas/chapter.schema";
import { UploadsService } from "../uploads/uploads.service";

@Injectable()
export class ExportsService {
  constructor(
    @InjectModel(ExportHistory.name) private exportHistoryModel: Model<ExportHistoryDocument>,
    @InjectModel(Book.name) private bookModel: Model<BookDocument>,
    @InjectModel(Chapter.name) private chapterModel: Model<ChapterDocument>,
    private readonly uploadsService: UploadsService
  ) {}

  async exportBookToPdf(bookId: string, userId: string): Promise<{ fileUrl: string }> {
    if (!Types.ObjectId.isValid(bookId)) throw new NotFoundException("Book not found");
    const book = await this.bookModel.findById(bookId);
    if (!book) throw new NotFoundException("Book not found");
    if (book.userId.toString() !== userId) {
      throw new ForbiddenException("You do not have access to this book");
    }

    const chapters = await this.chapterModel.find({ bookId: book._id }).sort({ order: 1 });
    const buffer = await this.renderPdf(book, chapters);

    const stored = await this.uploadsService.saveBuffer({
      buffer,
      filename: `${book.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.pdf`,
      mimetype: "application/pdf",
    });

    await this.exportHistoryModel.create({
      bookId: book._id,
      fileId: new Types.ObjectId(stored.id),
      format: "pdf",
    });

    return { fileUrl: stored.url };
  }

  private renderPdf(book: BookDocument, chapters: ChapterDocument[]): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument({ margin: 64, size: "A4", bufferPages: true });
      const chunks: Buffer[] = [];
      doc.on("data", (chunk) => chunks.push(chunk as Buffer));
      doc.on("end", () => resolve(Buffer.concat(chunks)));
      doc.on("error", reject);

      doc.font("Helvetica-Bold").fontSize(28).text(book.title, { align: "center" });
      if (book.genre) {
        doc.moveDown(0.5).font("Helvetica").fontSize(12).fillColor("#666").text(book.genre, {
          align: "center",
        });
      }
      if (book.description) {
        doc
          .moveDown(1)
          .fillColor("#333")
          .fontSize(11)
          .text(book.description, { align: "center" });
      }

      chapters.forEach((chapter, index) => {
        doc.addPage();
        doc
          .font("Helvetica-Bold")
          .fontSize(18)
          .fillColor("#000")
          .text(`${index + 1}. ${chapter.title}`);
        doc.moveDown(1);
        doc
          .font("Helvetica")
          .fontSize(12)
          .fillColor("#111")
          .text(this.stripHtml(chapter.content), { align: "left", lineGap: 4 });
      });

      doc.end();
    });
  }

  private stripHtml(html: string): string {
    return html
      .replace(/<\/(p|div|h[1-6]|li|blockquote)>/gi, "\n\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, "")
      .replace(/&nbsp;/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }
}
