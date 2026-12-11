import { defineConfig } from "vite";

/**
 * The component build: ESM, React left external.
 *
 * Unlike the script-tag build (vite.config.ts, React bundled in), this one runs
 * inside the consumer's own React tree, so it must use their React, not a
 * second copy.
 */
export default defineConfig({
  build: {
    lib: {
      entry: "src/react.tsx",
      formats: ["es"],
      fileName: () => "react.js",
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime", "react-dom/client"],
      // Rollup strips module-level directives from a bundle. Next's App Router
      // needs this one, because the component uses hooks.
      output: { banner: '"use client";' },
    },
    cssCodeSplit: false,
    minify: "esbuild",
    target: "es2020",
    // The script-tag build runs first and owns dist/. Don't wipe its output.
    emptyOutDir: false,
  },
});
