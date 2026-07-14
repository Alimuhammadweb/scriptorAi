import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiBearerAuth, ApiConsumes, ApiTags } from "@nestjs/swagger";
import { Types } from "mongoose";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import type { JwtPayload } from "../auth/strategies/jwt.strategy";
import { BooksService } from "./books.service";
import { CreateBookDto } from "./dto/create-book.dto";
import { UpdateBookDto } from "./dto/update-book.dto";
import { UploadsService } from "../uploads/uploads.service";

@ApiTags("books")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("books")
export class BooksController {
  constructor(
    private readonly booksService: BooksService,
    private readonly uploadsService: UploadsService
  ) {}

  @Get()
  findAll(@CurrentUser() user: JwtPayload) {
    return this.booksService.findAllForUser(user.sub);
  }

  // Must be declared before ":id" so it isn't swallowed by the dynamic route.
  @Get("stats")
  stats(@CurrentUser() user: JwtPayload) {
    return this.booksService.statsForUser(user.sub);
  }

  @Get(":id")
  findOne(@Param("id") id: string, @CurrentUser() user: JwtPayload) {
    return this.booksService.findOneForUser(id, user.sub);
  }

  @Post()
  create(@Body() dto: CreateBookDto, @CurrentUser() user: JwtPayload) {
    return this.booksService.create(user.sub, dto);
  }

  @Post(":id/duplicate")
  duplicate(@Param("id") id: string, @CurrentUser() user: JwtPayload) {
    return this.booksService.duplicate(id, user.sub);
  }

  @Post(":id/cover")
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(FileInterceptor("file"))
  async uploadCover(
    @Param("id") id: string,
    @CurrentUser() user: JwtPayload,
    @UploadedFile() file?: Express.Multer.File
  ) {
    if (!file) throw new BadRequestException("No file provided");
    const stored = await this.uploadsService.saveFile(file);
    return this.booksService.setCover(id, user.sub, new Types.ObjectId(stored.id));
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() dto: UpdateBookDto, @CurrentUser() user: JwtPayload) {
    return this.booksService.update(id, user.sub, dto);
  }

  @Delete(":id")
  remove(@Param("id") id: string, @CurrentUser() user: JwtPayload) {
    return this.booksService.remove(id, user.sub);
  }
}
