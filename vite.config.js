import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { createRequire } from "module";

const require = createRequire(import.meta.url);

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    req.on("end", () => resolve(Buffer.concat(chunks).toString()));
    req.on("error", reject);
  });
}

function groqApiPathname(url) {
  const raw = (url || "").split("?")[0];
  if (raw.length > 1 && raw.endsWith("/")) return raw.slice(0, -1);
  return raw;
}

function isGroqApiPost(req) {
  return req.method === "POST" && groqApiPathname(req.url) === "/api/groq";
}

function attachGroqApiMiddleware(middlewares, env) {
  const { completeChat } = require("./api/groq/groqClient.cjs");
  middlewares.use(async (req, res, next) => {
    if (!isGroqApiPost(req)) {
      next();
      return;
    }

    try {
      const rawBody = await readRequestBody(req);
      const body = rawBody ? JSON.parse(rawBody) : {};
      const { status, data } = await completeChat(body, env);

      res.statusCode = status;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(data));
    } catch (error) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json");
      res.end(
        JSON.stringify({
          error: error instanceof Error ? error.message : "Unknown error",
        })
      );
    }
  });
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      react(),
      {
        name: "groq-api-dev",
        configureServer(server) {
          attachGroqApiMiddleware(server.middlewares, env);
        },
        configurePreviewServer(server) {
          attachGroqApiMiddleware(server.middlewares, env);
        },
      },
    ],
    server: {
      host: true,
      port: 5173,
    },
  };
});
 