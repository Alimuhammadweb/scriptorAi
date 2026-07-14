export default () => ({
  port: parseInt(process.env.PORT ?? "4000", 10),
  apiPrefix: process.env.API_PREFIX ?? "api",
  corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:3000",

  mongodbUri: process.env.MONGODB_URI ?? "mongodb://localhost:27017/scriptor-ai",

  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET ?? "dev-access-secret",
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN ?? "15m",
    refreshSecret: process.env.JWT_REFRESH_SECRET ?? "dev-refresh-secret",
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? "7d",
  },

  gemini: {
    apiKey: process.env.GEMINI_API_KEY ?? "",
    model: process.env.GEMINI_MODEL ?? "gemini-2.0-flash",
  },

  clerk: {
    secretKey: process.env.CLERK_SECRET_KEY ?? "",
  },

  uploads: {
    maxSizeBytes: parseInt(process.env.MAX_UPLOAD_SIZE_BYTES ?? "5242880", 10),
  },
});
