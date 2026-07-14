import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Book, BookSchema } from "./schemas/book.schema";
import { Chapter, ChapterSchema } from "../chapters/schemas/chapter.schema";
import { BooksService } from "./books.service";
import { BooksController } from "./books.controller";
import { UploadsModule } from "../uploads/uploads.module";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Book.name, schema: BookSchema },
      { name: Chapter.name, schema: ChapterSchema },
    ]),
    UploadsModule,
  ],
  controllers: [BooksController],
  providers: [BooksService],
  exports: [BooksService],
})
export class BooksModule {}
