import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import type { JwtPayload } from "../auth/strategies/jwt.strategy";
import { ChaptersService } from "./chapters.service";
import { CreateChapterDto } from "./dto/create-chapter.dto";
import { UpdateChapterDto } from "./dto/update-chapter.dto";

@ApiTags("chapters")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("books/:bookId/chapters")
export class ChaptersController {
  constructor(private readonly chaptersService: ChaptersService) {}

  @Get()
  findAll(@Param("bookId") bookId: string, @CurrentUser() user: JwtPayload) {
    return this.chaptersService.findAll(bookId, user.sub);
  }

  @Post()
  create(
    @Param("bookId") bookId: string,
    @Body() dto: CreateChapterDto,
    @CurrentUser() user: JwtPayload
  ) {
    return this.chaptersService.create(bookId, user.sub, dto);
  }

  @Patch(":chapterId")
  update(
    @Param("bookId") bookId: string,
    @Param("chapterId") chapterId: string,
    @Body() dto: UpdateChapterDto,
    @CurrentUser() user: JwtPayload
  ) {
    return this.chaptersService.update(bookId, chapterId, user.sub, dto);
  }

  @Delete(":chapterId")
  remove(
    @Param("bookId") bookId: string,
    @Param("chapterId") chapterId: string,
    @CurrentUser() user: JwtPayload
  ) {
    return this.chaptersService.remove(bookId, chapterId, user.sub);
  }
}
