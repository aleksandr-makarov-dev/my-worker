import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const customers = sqliteTable("users_table", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  age: int().notNull(),
  email: text().notNull().unique(),
});

export * from "./auth-schema";
