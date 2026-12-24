import { Hono } from "hono";
import { createAuth } from "./lib/auth";
import { Scalar } from "@scalar/hono-api-reference";
import {
  describeResponse,
  describeRoute,
  openAPIRouteHandler,
} from "hono-openapi";

const app = new Hono<{ Bindings: Cloudflare.Env }>();

app.on(["GET", "POST"], "/api/auth/*", (c) => {
  const auth = createAuth(c.env);
  return auth.handler(c.req.raw);
});

app.get(
  "/",
  describeRoute({
    description: "Get current session or no session.",
    responses: {
      200: {
        description: "Current session information or no active session.",
      },
    },
  }),
  async (ctx) => {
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
  },
);

app.get(
  "/api/open-api",
  openAPIRouteHandler(app, {
    documentation: {
      info: {
        title: "Hono API",
        version: "1.0.0",
        description: "Greeting API",
      },
      servers: [{ url: "http://localhost:5173", description: "Local Server" }],
    },
  }),
);

app.get(
  "/docs",
  Scalar({
    pageTitle: "API Documentation",
    sources: [
      { url: "/api/open-api", title: "API" },
      // Better Auth schema generation endpoint
      { url: "/api/auth/open-api/generate-schema", title: "Auth" },
    ],
  }),
);

export default app;
