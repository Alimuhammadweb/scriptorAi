import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { APP_GUARD } from "@nestjs/core";
import configuration from "./config/configuration";
import { DatabaseModule } from "./database/database.module";
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { BooksModule } from "./modules/books/books.module";
import { ChaptersModule } from "./modules/chapters/chapters.module";
import { AiModule } from "./modules/ai/ai.module";
import { UploadsModule } from "./modules/uploads/uploads.module";
import { ExportsModule } from "./modules/exports/exports.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 120 }]),
    DatabaseModule,
    AuthModule,
    UsersModule,
    BooksModule,
    ChaptersModule,
    AiModule,
    UploadsModule,
    ExportsModule,
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
