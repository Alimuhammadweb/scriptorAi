import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  _id!: Types.ObjectId;

  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true, index: true })
  email!: string;

  // Clerk's user id (e.g. "user_xxx"). Sparse+unique so legacy rows without
  // it (from before the Clerk migration) don't collide on null.
  @Prop({ type: String, default: null, index: true, unique: true, sparse: true })
  clerkId?: string | null;

  @Prop({ required: false, select: false })
  passwordHash?: string;

  // Reference to a GridFS file id (stored in MongoDB, no separate storage needed).
  @Prop({ type: Types.ObjectId, ref: "UploadFile", default: null })
  avatarFileId?: Types.ObjectId | null;

  @Prop({ type: String, default: null, select: false })
  hashedRefreshToken?: string | null;

  createdAt?: Date;
  updatedAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
