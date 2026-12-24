import { Hono } from "hono";
import { createAuth } from "./lib/auth";

const app = new Hono<{ Bindings: Cloudflare.Env }>();

app.on(["GET", "POST"], "/api/auth/*", (c) => {
  const auth = createAuth(c.env);
  return auth.handler(c.req.raw);
});

app.get("/", async (ctx) => {
  const auth = createAuth(ctx.env);

  const session = await auth.api.getSession({ headers: ctx.req.raw.headers });

  if (!session) {
    return ctx.json({ message: `No session. Hello ${ctx.env.WORLD}!` });
  }

  return ctx.json({
    authenticated: true,
    user: session.user,
    session: session.session,
  });
});

export default app;
