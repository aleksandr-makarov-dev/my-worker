import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { drizzle } from "drizzle-orm/d1";

export const auth = betterAuth({
  database: drizzleAdapter(drizzle({} as any), {
    provider: "sqlite",
  }),
  advanced: {
    database: {
      joins: false,
    },
  },
});
