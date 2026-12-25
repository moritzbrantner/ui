import path from "node:path";
import { fileURLToPath } from "node:url";

import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import { mergeConfig } from "vite";

const packageRoot = fileURLToPath(new URL("../", import.meta.url));

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  staticDirs: ["./public"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y", "@storybook/addon-vitest"],
  features: {
    // The visual checks run against a development build: only there do interactions in play
    // functions flush React updates (`act`), as they do on the dev server.
    developmentModeForBuild: process.env.UI_STORYBOOK_DEVELOPMENT === "1",
  },
  core: {
    builder: "@storybook/builder-vite",
  },
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  viteFinal(baseConfig) {
    return mergeConfig(baseConfig, {
      plugins: [tailwindcss()],
      resolve: {
        alias: [
          {
            find: /^@moritzbrantner\/ui$/,
            replacement: path.resolve(packageRoot, "src/index.ts"),
          },
          {
            find: /^@moritzbrantner\/ui\/themes$/,
            replacement: path.resolve(packageRoot, "src/themes.tsx"),
          },
          {
            find: /^@moritzbrantner\/ui\/components\/(.+)$/,
            replacement: path.resolve(packageRoot, "src/components/$1.tsx"),
          },
          {
            find: /^@moritzbrantner\/ui\/lib\/cn$/,
            replacement: path.resolve(packageRoot, "src/lib/cn.ts"),
          },
        ],
        dedupe: ["react", "react-dom", "three"],
      },
      optimizeDeps: {
        include: [
          "@storybook/addon-a11y/preview",
          "@storybook/react-vite",
          "@react-three/fiber",
          "@base-ui/react",
          "@tanstack/react-table",
          "class-variance-authority",
          "clsx",
          "cmdk",
          "date-fns",
          "embla-carousel-react",
          "input-otp",
          "lucide-react",
          "radix-ui",
          "react",
          "react/jsx-dev-runtime",
          "react-resizable-panels",
          "sonner",
          "tailwind-merge",
          "three",
          "vaul",
        ],
      },
      build: {
        chunkSizeWarningLimit: 2200,
        rolldownOptions: {
          checks: {
            pluginTimings: false,
          },
        },
      },
      server: {
        allowedHosts: ["127.0.0.1", "localhost"],
      },
    });
  },
};

export default config;
