import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { TreeView, type TreeViewNode } from "./tree-view";

const projectFolders: TreeViewNode[] = [
  {
    id: "project",
    label: "Project",
    description: "Application workspace",
    defaultExpanded: true,
    children: [
      {
        id: "src",
        label: "src",
        defaultExpanded: true,
        children: [
          { id: "components", label: "components", badge: "12", children: [] },
          { id: "app", label: "app", badge: "8", children: [] },
          { id: "index", label: "index.tsx" },
        ],
      },
      {
        id: "public",
        label: "public",
        children: [
          { id: "favicon", label: "favicon.svg" },
          { id: "manifest", label: "manifest.json" },
        ],
      },
      { id: "package", label: "package.json" },
    ],
  },
  {
    id: "docs",
    label: "docs",
    children: [
      { id: "architecture", label: "architecture.md" },
      { id: "release", label: "release-notes.md" },
    ],
  },
];

const meta = {
  title: "Components/Data Display/Tree View",
  component: TreeView,
  tags: ["autodocs", "test"],
  args: {
    nodes: projectFolders,
    onSelectedIdChange: fn(),
    onExpandedIdsChange: fn(),
  },
} satisfies Meta<typeof TreeView>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Folders: Story = {
  args: {
    defaultSelectedId: "src",
    className: "max-w-sm",
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("treeitem", { name: /public/ }));
    await expect(canvas.getByText("favicon.svg")).toBeInTheDocument();
    await expect(args.onSelectedIdChange).toHaveBeenCalledWith(
      "public",
      expect.objectContaining({ id: "public" }),
    );
  },
};

export const Empty: Story = {
  args: {
    nodes: [],
  },
};

export const KeyboardOutliner: Story = {
  args: {
    "aria-label": "Scene objects",
    selectedId: "locked",
    nodes: [
      {
        id: "scene",
        label: "Scene",
        defaultExpanded: true,
        children: [
          {
            id: "locked",
            label: "Locked layer",
            disabled: true,
            defaultExpanded: true,
            children: [{ id: "camera", label: "Camera" }],
          },
        ],
      },
      { id: "lights", label: "Lights" },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const scene = canvas.getByRole("treeitem", { name: "Scene" });
    const camera = canvas.getByRole("treeitem", { name: "Camera" });
    await expect(scene).toHaveAttribute("tabindex", "0");
    scene.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(camera).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(scene).toHaveFocus();
    await userEvent.keyboard("{End}");
    await expect(canvas.getByRole("treeitem", { name: "Lights" })).toHaveFocus();
  },
};
