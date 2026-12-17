import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// TURNSTILE_SITE_KEY is public by design (it ships in the page). It is read here
// at build time so it needs no VITE_ prefix, which Vercel warns about for names
// containing "KEY". Never expose TURNSTILE_SECRET_KEY the same way.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), tailwindcss()],
    define: {
      __TURNSTILE_SITE_KEY__: JSON.stringify(env.TURNSTILE_SITE_KEY || ""),
    },
  };
});
