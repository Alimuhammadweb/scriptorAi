import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

export type ChapterDocument = Chapter & Document;

@Schema({ timestamps: true })
export class Chapter {
  _id!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: "Book", required: true, index: true })
  bookId!: Types.ObjectId;

  @Prop({ required: true, trim: true, default: "Untitled chapter" })
  title!: string;

  // TipTap HTML content.
  @Prop({ default: "" })
  content!: string;

  @Prop({ default: 0 })
  order!: number;

  @Prop({ default: 0 })
  wordCount!: number;

  createdAt?: Date;
  updatedAt?: Date;
}

export const ChapterSchema = SchemaFactory.createForClass(Chapter);
