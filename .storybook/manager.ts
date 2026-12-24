import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

const brand = {
  brandTitle: "@moritzbrantner/ui",
  brandUrl: "https://github.com/moritzbrantner/ui",
  brandTarget: "_blank",
};

const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;

addons.setConfig({
  theme: create({ base: dark ? "dark" : "light", ...brand }),
  layoutCustomisations: {
    // The overview has no controls to show below it.
    showPanel: ({ storyId }, defaultValue) => !storyId?.startsWith("overview--") && defaultValue,
  },
});
