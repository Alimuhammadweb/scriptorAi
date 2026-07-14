import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AiHistory, AiHistorySchema } from "./schemas/ai-history.schema";
import { AiService } from "./ai.service";
import { AiController } from "./ai.controller";

@Module({
  imports: [MongooseModule.forFeature([{ name: AiHistory.name, schema: AiHistorySchema }])],
  controllers: [AiController],
  providers: [AiService],
})
export class AiModule {}
