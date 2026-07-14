import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import type { AiAction } from "./ai-action.type";

export type AiHistoryDocument = AiHistory & Document;

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class AiHistory {
  _id!: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: "User", required: true, index: true })
  userId!: Types.ObjectId;

  @Prop({ required: true })
  action!: AiAction;

  @Prop({ required: true })
  prompt!: string;

  @Prop({ required: true })
  response!: string;

  createdAt?: Date;
}

export const AiHistorySchema = SchemaFactory.createForClass(AiHistory);
