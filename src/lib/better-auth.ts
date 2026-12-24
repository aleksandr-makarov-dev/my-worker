import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { betterAuth } from "better-auth";
import { drizzle } from "drizzle-orm/d1";

export const auth = (env: Cloudflare.Env): ReturnType<typeof betterAuth> => {
  const db = drizzle(env.D1);

  return betterAuth({
    database: drizzleAdapter(db, { provider: "sqlite" }),
    baseURL: "",
    secret: "",
  });
};
