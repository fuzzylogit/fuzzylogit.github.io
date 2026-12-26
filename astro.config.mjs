// @ts-check
import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";

export default defineConfig({
  site: "https://www.fuzzylogit.dev",
  // Keep the generated HTML in dist/ indented and readable instead of minified.
  compressHTML: false,
  integrations: [
    // Must come before any MDX integration if you add one later.
    expressiveCode({
      themes: ["rose-pine-dawn"],
      plugins: [pluginLineNumbers(), pluginCollapsibleSections()],
      defaultProps: {
        // Line numbers are opt-in per block: ```js showLineNumbers
        showLineNumbers: false,
      },
      styleOverrides: {
        borderRadius: "10px",
        borderColor: "var(--faint)",
        codeFontFamily: "var(--mono)",
        codeFontSize: "0.82rem",
        codeLineHeight: "1.6",
        uiFontFamily: "var(--serif)",
        uiFontSize: "0.95rem",
        frames: {
          shadowColor: "rgba(90, 64, 40, .12)",
          editorActiveTabIndicatorTopColor: "var(--accent)",
          terminalTitlebarDotsOpacity: "0.5",
        },
        textMarkers: {
          // terracotta highlights to match the site's accent instead of the default blue
          markBackground: "#b4593c22",
          markBorderColor: "#b4593c99",
        },
      },
    }),
  ],
});
