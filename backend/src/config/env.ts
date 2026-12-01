const port = Number(process.env.PORT ?? 3001);
const defaultFrontendOrigins = [
  "http://localhost:8081",
  "http://127.0.0.1:8081",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];
const frontendOrigins = (process.env.FRONTEND_ORIGIN ?? defaultFrontendOrigins.join(","))
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const isProduction = process.env.NODE_ENV === "production";
const appBaseUrl = process.env.APP_BASE_URL?.trim() ||
  (isProduction ? process.env.FRONTEND_ORIGIN?.split(",")[0]?.trim() : "http://localhost:8081");

if (frontendOrigins.length === 0) {
  throw new Error("FRONTEND_ORIGIN must contain at least one allowed origin.");
}
if (!appBaseUrl) {
  throw new Error("Set APP_BASE_URL or FRONTEND_ORIGIN to the deployed frontend URL in production.");
}

const geminiModel = process.env.GEMINI_MODEL?.trim() || "gemini-3.8-flash";
const geminiFallbackModel = process.env.GEMINI_FALLBACK_MODEL?.trim() || "gemini-3.5-flash-lite";

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid TCP port between 1 and 65535.");
}

if (!/^[a-zA-Z0-9._-]{1,80}$/.test(geminiModel) || !/^[a-zA-Z0-9._-]{1,80}$/.test(geminiFallbackModel)) {
  throw new Error("Gemini model names must contain only letters, numbers, dots, underscores, or hyphens.");
}

export const env = {
  port,
  frontendOrigins,
  databaseUrl: process.env.DATABASE_URL?.trim() || "",
  appBaseUrl,
  smtpUser: process.env.SMTP_USER?.trim() || undefined,
  smtpAppPassword: process.env.SMTP_APP_PASSWORD?.replace(/\s/g, "") || undefined,
  smtpFrom: process.env.SMTP_FROM?.trim() || undefined,
  googleClientId: process.env.GOOGLE_CLIENT_ID?.trim() || undefined,
  trustProxy: process.env.TRUST_PROXY === "1" || process.env.TRUST_PROXY?.toLowerCase() === "true",
  serpApiKey: process.env.SERPAPI_API_KEY,
  productSearchCountry: process.env.PRODUCT_SEARCH_COUNTRY ?? "in",
  productSearchLanguage: process.env.PRODUCT_SEARCH_LANGUAGE ?? "en",
  geminiApiKey: process.env.GEMINI_API_KEY?.trim() || undefined,
  geminiModel,
  geminiFallbackModel,
  isProduction,
};
