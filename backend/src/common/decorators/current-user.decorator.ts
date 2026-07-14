import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { JwtPayload } from "../../modules/auth/strategies/jwt.strategy";

/**
 * Extracts the authenticated user's JWT payload from the request.
 * Usage: @CurrentUser() user: JwtPayload
 */
export const CurrentUser = createParamDecorator(
  (data: keyof JwtPayload | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user: JwtPayload = request.user;
    return data ? user?.[data] : user;
  }
);
