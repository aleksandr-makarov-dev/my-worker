import { Hono } from "hono";

const app = new Hono<{ Bindings: Cloudflare.Env }>();

app.on(["GET", "POST"], "/api/*", (c) => {
  return auth(c.env).handler(c.req.raw);
});

app.get("/", (ctx) => {
  return ctx.json({ message: `Hello ${ctx.env.WORLD}!` });
});

export default app;
