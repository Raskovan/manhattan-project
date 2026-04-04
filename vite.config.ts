import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/** Match deploy path under the domain (see index.html og:url). Dev uses `/` for simpler local URLs. */
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === "production" ? "/manhattan-project/" : "/",
}));
