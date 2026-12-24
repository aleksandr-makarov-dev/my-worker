import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { drizzle } from "drizzle-orm/d1";

export const auth = betterAuth({
  database: drizzleAdapter(drizzle({} as any), {
    provider: "sqlite",
  }),
  emailAndPassword: {
    enabled: true,
  },
});
