import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { User, UserDocument } from "./schemas/user.schema";
import { UpdateUserDto } from "./dto/update-user.dto";

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async findById(id: string): Promise<UserDocument> {
    const user = await this.userModel.findById(id);
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  async findByEmail(email: string, withPassword = false): Promise<UserDocument | null> {
    const query = this.userModel.findOne({ email: email.toLowerCase() });
    if (withPassword) query.select("+passwordHash");
    return query.exec();
  }

  async findByClerkId(clerkId: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ clerkId });
  }

  async create(data: { name: string; email: string; passwordHash: string }): Promise<UserDocument> {
    return this.userModel.create({
      name: data.name,
      email: data.email.toLowerCase(),
      passwordHash: data.passwordHash,
    });
  }

  /**
   * Books/chapters/etc. are all owned by a Mongo ObjectId, but Clerk hands us
   * a "user_xxx" style id instead. This looks up the local user tied to that
   * Clerk id, or provisions one on the caller's first authenticated request
   * (linking by email if a legacy password-based account already exists).
   */
  async findOrCreateByClerkId(
    clerkId: string,
    profile: { email: string; name: string }
  ): Promise<UserDocument> {
    const existing = await this.userModel.findOne({ clerkId });
    if (existing) return existing;

    const email = profile.email.toLowerCase();
    const byEmail = await this.userModel.findOne({ email });
    if (byEmail) {
      byEmail.clerkId = clerkId;
      await byEmail.save();
      return byEmail;
    }

    return this.userModel.create({
      name: profile.name || email,
      email,
      clerkId,
    });
  }

  async update(id: string, dto: UpdateUserDto): Promise<UserDocument> {
    const user = await this.userModel.findByIdAndUpdate(id, dto, { new: true });
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  async setAvatar(id: string, fileId: Types.ObjectId | null): Promise<UserDocument> {
    const user = await this.userModel.findByIdAndUpdate(
      id,
      { avatarFileId: fileId },
      { new: true }
    );
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  async setRefreshTokenHash(id: string, hashedRefreshToken: string | null): Promise<void> {
    await this.userModel.findByIdAndUpdate(id, { hashedRefreshToken });
  }

  async findByIdWithRefreshHash(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).select("+hashedRefreshToken");
  }

  toResponse(user: UserDocument): UserResponse {
    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      avatar: user.avatarFileId ? `/api/uploads/${user.avatarFileId.toString()}` : undefined,
      createdAt: (user.createdAt ?? new Date()).toISOString(),
    };
  }
}
