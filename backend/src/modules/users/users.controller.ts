import {
  BadRequestException,
  Body,
  Controller,
  Get,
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
import { UsersService } from "./users.service";
import { UpdateUserDto } from "./dto/update-user.dto";
import { UploadsService } from "../uploads/uploads.service";

@ApiTags("users")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("users")
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly uploadsService: UploadsService
  ) {}

  @Get("me")
  async me(@CurrentUser() user: JwtPayload) {
    const doc = await this.usersService.findById(user.sub);
    return this.usersService.toResponse(doc);
  }

  @Patch("me")
  async updateMe(@CurrentUser() user: JwtPayload, @Body() dto: UpdateUserDto) {
    const doc = await this.usersService.update(user.sub, dto);
    return this.usersService.toResponse(doc);
  }

  // Avatar image is stored in MongoDB via GridFS (see UploadsService) — the
  // user document only keeps a reference (avatarFileId), not the binary.
  @Post("me/avatar")
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(FileInterceptor("file"))
  async uploadAvatar(
    @CurrentUser() user: JwtPayload,
    @UploadedFile() file?: Express.Multer.File
  ) {
    if (!file) throw new BadRequestException("No file provided");
    const stored = await this.uploadsService.saveFile(file);
    const doc = await this.usersService.setAvatar(user.sub, new Types.ObjectId(stored.id));
    return this.usersService.toResponse(doc);
  }
}
