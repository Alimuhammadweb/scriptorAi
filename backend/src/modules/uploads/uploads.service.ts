import { Injectable, NotFoundException, PayloadTooLargeException } from "@nestjs/common";
import { InjectConnection } from "@nestjs/mongoose";
import { ConfigService } from "@nestjs/config";
import { Connection, Types } from "mongoose";
import { GridFSBucket, GridFSBucketReadStream } from "mongodb";
import { Readable } from "stream";

export interface StoredFile {
  id: string;
  filename: string;
  mimetype: string;
  size: number;
  url: string;
}

/**
 * Stores uploaded images (avatars, book covers, in-editor images) directly in
 * MongoDB via GridFS. No separate object storage (S3/etc) is needed — files
 * live in the same database as everything else, chunked automatically.
 */
@Injectable()
export class UploadsService {
  private bucket: GridFSBucket;

  constructor(
    @InjectConnection() private readonly connection: Connection,
    private readonly config: ConfigService
  ) {
    if (!this.connection.db) {
      throw new Error("MongoDB connection is not established");
    }
    this.bucket = new GridFSBucket(this.connection.db, { bucketName: "uploads" });
  }

  async saveBuffer(params: {
    buffer: Buffer;
    filename: string;
    mimetype: string;
  }): Promise<StoredFile> {
    const uploadStream = this.bucket.openUploadStream(params.filename, {
      contentType: params.mimetype,
      metadata: { size: params.buffer.length },
    });

    await new Promise<void>((resolve, reject) => {
      Readable.from(params.buffer)
        .pipe(uploadStream)
        .on("error", reject)
        .on("finish", () => resolve());
    });

    const id = uploadStream.id.toString();
    return {
      id,
      filename: params.filename,
      mimetype: params.mimetype,
      size: params.buffer.length,
      url: `/api/uploads/${id}`,
    };
  }

  async saveFile(file: Express.Multer.File): Promise<StoredFile> {
    const maxSize = this.config.get<number>("uploads.maxSizeBytes") ?? 5 * 1024 * 1024;
    if (file.size > maxSize) {
      throw new PayloadTooLargeException(
        `File exceeds maximum allowed size of ${Math.floor(maxSize / 1024 / 1024)}MB`
      );
    }

    const uploadStream = this.bucket.openUploadStream(file.originalname, {
      contentType: file.mimetype,
      metadata: { size: file.size },
    });

    await new Promise<void>((resolve, reject) => {
      Readable.from(file.buffer)
        .pipe(uploadStream)
        .on("error", reject)
        .on("finish", () => resolve());
    });

    const id = uploadStream.id.toString();
    return {
      id,
      filename: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
      url: `/api/uploads/${id}`,
    };
  }

  async openDownloadStream(id: string): Promise<{
    stream: GridFSBucketReadStream;
    contentType: string;
    filename: string;
  }> {
    if (!Types.ObjectId.isValid(id)) throw new NotFoundException("File not found");

    const files = await this.bucket.find({ _id: new Types.ObjectId(id) }).toArray();
    const fileDoc = files[0];
    if (!fileDoc) throw new NotFoundException("File not found");

    return {
      stream: this.bucket.openDownloadStream(new Types.ObjectId(id)),
      contentType: fileDoc.contentType ?? "application/octet-stream",
      filename: fileDoc.filename,
    };
  }

  async deleteFile(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) return;
    await this.bucket.delete(new Types.ObjectId(id)).catch(() => undefined);
  }
}
