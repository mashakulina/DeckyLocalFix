import deckyPlugin from "@decky/rollup";

// Один файл dist/index.js: иначе относительные import() к chunk-* часто дают
// "Failed to fetch dynamically imported module" при загрузке с 127.0.0.1:1337
export default deckyPlugin({
  output: {
    inlineDynamicImports: true,
  },
});
