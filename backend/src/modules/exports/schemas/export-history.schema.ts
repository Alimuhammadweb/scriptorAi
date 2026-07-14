import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

export type ExportHistoryDocument = ExportHistory & Document;

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class ExportHistory {
  _id!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: "Book", required: true, index: true })
  bookId!: Types.ObjectId;

  // GridFS file id where the generated PDF binary lives.
  @Prop({ type: Types.ObjectId, ref: "UploadFile", required: true })
  fileId!: Types.ObjectId;

  @Prop({ default: "pdf" })
  format!: "pdf";

  createdAt?: Date;
}

export const ExportHistorySchema = SchemaFactory.createForClass(ExportHistory);
