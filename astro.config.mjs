import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://holts-shoe.github.io",
  trailingSlash: "always",
  redirects: {
    "/llm-anecdotes": "/ai-anecdotes",
  },
});
