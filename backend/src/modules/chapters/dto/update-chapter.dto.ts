import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsInt, IsOptional, IsString, Min } from "class-validator";

export class UpdateChapterDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ description: "TipTap HTML content" })
  @IsOptional()
  @IsString()
  content?: string;

  @ApiPropertyOptional({ description: "Position among the book's chapters" })
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number;
}
