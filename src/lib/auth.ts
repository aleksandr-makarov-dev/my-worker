import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";

import { createDb } from "../db";
import * as schema from "../db/auth-schema";
import { openAPI } from "better-auth/plugins";

export function createAuth(env: Cloudflare.Env) {
  const db = createDb(env.D1);

  return betterAuth({
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,

    database: drizzleAdapter(db, {
      provider: "sqlite",
      schema,
    }),
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
    },
    plugins: [openAPI()],
  });
}
