import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import { AI_ACTIONS, AiAction } from "../schemas/ai-action.type";

export class GenerateDto {
  @ApiProperty({ enum: AI_ACTIONS })
  @IsEnum(AI_ACTIONS)
  action!: AiAction;

  @ApiProperty({ example: "The old house stood at the edge of the forest..." })
  @IsString()
  @MinLength(1)
  text!: string;

  @ApiPropertyOptional({ example: "Spanish" })
  @IsOptional()
  @IsString()
  targetLanguage?: string;
}
