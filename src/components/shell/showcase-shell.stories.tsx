import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { PageContent, PageDescription, PageHeader, PageShell, PageTitle } from "./app-layout";
import { labCatalog } from "../../lib/lab-catalog";
import { ShowcaseShell } from "./showcase-shell";

const meta = {
  title: "Shell/Showcase Shell",
  component: ShowcaseShell,
  tags: ["autodocs", "test"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ShowcaseShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Labs: Story = {
  args: {
    projects: labCatalog,
    currentId: "crdt-lab",
    familyLabel: "Labs",
    nav: [
      { label: "Lists", href: "#lists", active: true },
      { label: "Scenarios", href: "#scenarios" },
    ],
    builtWith: [
      {
        label: "ui",
        href: "https://github.com/moritzbrantner/ui",
        description: "Components, themes and this shell.",
      },
      {
        label: "rust-kernels",
        href: "https://github.com/moritzbrantner/rust-kernels",
        description: "Compares the replicas after each delivery.",
      },
      {
        label: "charts",
        href: "https://github.com/moritzbrantner/charts",
        description: "The charts of the benchmarks.",
      },
      {
        label: "tables",
        href: "https://github.com/moritzbrantner/tables",
        description: "The table of all counts.",
      },
    ],
    children: (
      <PageShell background="none">
        <PageContent>
          <PageHeader>
            <PageTitle>Reorder one list on two replicas</PageTitle>
            <PageDescription>Deliver the moves later and see which one wins.</PageDescription>
          </PageHeader>
          <p>Experiment</p>
        </PageContent>
      </PageShell>
    ),
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Labs" }));
    const directory = await within(document.body).findByRole("dialog", { name: "Labs" });
    await expect(within(directory).getByRole("link", { name: /Cloth Lab/ })).toBeVisible();
    await userEvent.keyboard("{Escape}");
  },
};

export const ManyPages: Story = {
  args: {
    projects: labCatalog,
    currentId: "3d-lab",
    familyLabel: "Labs",
    nav: [
      "Lessons",
      "Editor",
      "Materials",
      "Normal maps",
      "Model files",
      "Level of detail",
      "Skeletons",
      "Timing",
      "Renderers",
      "Benchmarks",
    ].map((label) => ({ label, href: `#${label}`, active: label === "Timing" })),
    children: <main className="p-6">Playback timing</main>,
  },
};

/** Eight links with the longest names of the labs. On phones they start in two lines. */
export const ManyBuildingBlocks: Story = {
  args: {
    projects: labCatalog,
    currentId: "cloth-lab",
    familyLabel: "Labs",
    builtWith: [
      "three-d-renderer",
      "physics-engine",
      "audio-analysis",
      "rust-kernels",
      "3D Lab crates",
      "charts",
      "tables",
      "ui",
    ].map((label) => ({
      label,
      href: `https://github.com/moritzbrantner/${label}`,
      description: "What it contributes here.",
    })),
    children: <main className="p-6">Fabric</main>,
  },
};

export const OtherFamily: Story = {
  args: {
    projects: [
      {
        id: "scrabble",
        name: "Scrabble",
        topic: "Board games",
        summary: "Word game with custom boards.",
        href: "https://moritzbrantner.github.io/scrabble/",
        sourceHref: "https://github.com/moritzbrantner/scrabble",
      },
    ],
    currentId: "scrabble",
    familyLabel: "Games",
    children: <main className="p-6">Board</main>,
  },
};
