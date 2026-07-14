import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

export type BookDocument = Book & Document;

@Schema({ timestamps: true })
export class Book {
  _id!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: "User", required: true, index: true })
  userId!: Types.ObjectId;

  @Prop({ required: true, trim: true })
  title!: string;

  @Prop({ trim: true })
  description?: string;

  @Prop({ trim: true })
  genre?: string;

  // Reference to a GridFS file id — cover image binary lives in MongoDB too.
  @Prop({ type: Types.ObjectId, ref: "UploadFile", default: null })
  coverImageFileId?: Types.ObjectId | null;

  @Prop({ default: 0 })
  totalWords!: number;

  createdAt?: Date;
  updatedAt?: Date;
}

export const BookSchema = SchemaFactory.createForClass(Book);
