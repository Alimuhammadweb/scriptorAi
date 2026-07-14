import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { createClerkClient, verifyToken } from "@clerk/backend";
import { UsersService } from "../../users/users.service";

/**
 * Verifies the Clerk session token sent as `Authorization: Bearer <token>`
 * by the frontend (see frontend/lib/api.ts), then resolves it to the local
 * Mongo user that the rest of the app (books, chapters, uploads, ...) keys
 * everything off of. On a brand-new Clerk identity's first request, it
 * provisions (or links, by email) the matching local user record.
 *
 * Kept as `JwtAuthGuard` so every existing `@UseGuards(JwtAuthGuard)` /
 * `@CurrentUser()` call site across the app keeps working unchanged.
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly config: ConfigService,
    private readonly usersService: UsersService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader: string | undefined = request.headers?.authorization;
    const token =
      authHeader && authHeader.startsWith("Bearer ") ? authHeader.slice(7) : undefined;

    if (!token) {
      throw new UnauthorizedException("Missing bearer token");
    }

    const secretKey = this.config.get<string>("clerk.secretKey");
    if (!secretKey) {
      throw new UnauthorizedException("Clerk is not configured on the server");
    }

    let clerkUserId: string;
    try {
      const verified = await verifyToken(token, { secretKey });
      clerkUserId = verified.sub;
    } catch {
      throw new UnauthorizedException("Invalid or expired session");
    }

    let user = await this.usersService.findByClerkId(clerkUserId);

    if (!user) {
      // First time we've seen this Clerk identity — fetch their profile from
      // Clerk and link/create the local user record.
      const clerkClient = createClerkClient({ secretKey });
      const clerkUser = await clerkClient.users.getUser(clerkUserId);
      const email =
        clerkUser.primaryEmailAddress?.emailAddress ??
        clerkUser.emailAddresses[0]?.emailAddress ??
        "";
      if (!email) {
        throw new UnauthorizedException("Clerk account has no email address");
      }
      const name = [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") || email;
      user = await this.usersService.findOrCreateByClerkId(clerkUserId, { email, name });
    }

    request.user = { sub: user._id.toString(), email: user.email };
    return true;
  }
}
