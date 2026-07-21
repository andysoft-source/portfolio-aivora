import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const GROQ_API_KEY = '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';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': {
        target: 'https://api.groq.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/groq/, '/openai/v1/chat/completions'),
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq) => {
            proxyReq.setHeader('Authorization', `Bearer ${GROQ_API_KEY}`);
          });
        },
      },
    },
  },
});
