import { ApiProperty } from "@nestjs/swagger";
import { IsString, MinLength } from "class-validator";

export class CreateChapterDto {
  @ApiProperty({ example: "Chapter One" })
  @IsString()
  @MinLength(1)
  title!: string;
}
