import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ExportHistory, ExportHistorySchema } from "./schemas/export-history.schema";
import { Book, BookSchema } from "../books/schemas/book.schema";
import { Chapter, ChapterSchema } from "../chapters/schemas/chapter.schema";
import { ExportsService } from "./exports.service";
import { ExportsController } from "./exports.controller";
import { UploadsModule } from "../uploads/uploads.module";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ExportHistory.name, schema: ExportHistorySchema },
      { name: Book.name, schema: BookSchema },
      { name: Chapter.name, schema: ChapterSchema },
    ]),
    UploadsModule,
  ],
  controllers: [ExportsController],
  providers: [ExportsService],
})
export class ExportsModule {}
