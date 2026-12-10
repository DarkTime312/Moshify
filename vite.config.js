// vite.config.js
import { defineConfig } from "vite";
import browserslist from "browserslist";
import { browserslistToTargets, transform } from "lightningcss";
import postcss from "postcss";
import cascadeLayers from "@csstools/postcss-cascade-layers";

const targets = browserslistToTargets(browserslist());

export default defineConfig({
  dev: {
    sourcemap: {
      css: true, // <-- Moved here for Vite 8!
    },
  },
  css: {
    transformer: "lightningcss",
    lightningcss: { targets },
  },
  build: {
    cssMinify: "lightningcss",
    assetsInlineLimit: 0,
  },
  plugins: [
    {
      name: "postbuild-cascade-layers",
      apply: "build",
      async generateBundle(_, bundle) {
        for (const file of Object.values(bundle)) {
          if (file.type === "asset" && file.fileName.endsWith(".css")) {
            const postcssResult = await postcss([cascadeLayers()]).process(
              file.source,
              { from: undefined },
            );
            const minified = transform({
              filename: file.fileName,
              code: Buffer.from(postcssResult.css),
              minify: true,
              targets,
            });
            file.source = minified.code;
          }
        }
      },
    },
  ],
});
