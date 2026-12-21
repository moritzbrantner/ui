import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";

import { TreeView, type TreeViewNode } from "../../labs";

const folders: TreeViewNode[] = [
  {
    id: "root",
    label: "Root",
    children: [
      {
        id: "src",
        label: "Source",
        children: [
          { id: "components", label: "components" },
          { id: "index", label: "index.tsx" },
        ],
      },
      { id: "readme", label: "README.md" },
    ],
  },
  {
    id: "docs",
    label: "Docs",
    children: [{ id: "api", label: "api.md" }],
  },
];

describe("TreeView", () => {
  test("renders nested folders on expansion", () => {
    render(<TreeView nodes={folders} />);

    expect(screen.getByRole("tree")).toBeTruthy();
    expect(screen.getByRole("treeitem", { name: /Root/ }).getAttribute("aria-expanded")).toBe(
      "false",
    );
    expect(screen.queryByText("Source")).toBeNull();

    fireEvent.click(screen.getByRole("treeitem", { name: /Root/ }));

    expect(screen.getByRole("treeitem", { name: /Root/ }).getAttribute("aria-expanded")).toBe(
      "true",
    );
    expect(screen.getByRole("treeitem", { name: /Source/ })).toBeTruthy();
  });

  test("selects nodes and reports the selected node", () => {
    const onSelectedIdChange = vi.fn();

    render(
      <TreeView
        nodes={folders}
        defaultExpandedIds={["root"]}
        onSelectedIdChange={onSelectedIdChange}
      />,
    );

    fireEvent.click(screen.getByRole("treeitem", { name: /README.md/ }));

    expect(onSelectedIdChange).toHaveBeenCalledWith(
      "readme",
      expect.objectContaining({ id: "readme" }),
    );
    expect(screen.getByRole("treeitem", { name: /README.md/ }).getAttribute("aria-selected")).toBe(
      "true",
    );
  });

  test("supports tree keyboard navigation", () => {
    const onSelectedIdChange = vi.fn();

    render(<TreeView nodes={folders} onSelectedIdChange={onSelectedIdChange} />);

    const root = screen.getByRole("treeitem", { name: /Root/ });
    root.focus();
    fireEvent.keyDown(root, { key: "ArrowRight" });

    const source = screen.getByRole("treeitem", { name: /Source/ });
    expect(source).toBeTruthy();

    fireEvent.keyDown(root, { key: "ArrowDown" });
    expect(document.activeElement).toBe(source);

    fireEvent.keyDown(source, { key: "Enter" });
    expect(onSelectedIdChange).toHaveBeenCalledWith("src", expect.objectContaining({ id: "src" }));
    expect(screen.getByRole("treeitem", { name: /components/ })).toBeTruthy();
  });
});

describe("TreeView keyboard focus", () => {
  const nodes: TreeViewNode[] = [
    {
      id: "workspace",
      label: "Workspace",
      defaultExpanded: true,
      children: [
        {
          id: "locked",
          label: "Locked",
          disabled: true,
          defaultExpanded: true,
          children: [{ id: "file", label: "File" }],
        },
      ],
    },
    { id: "other", label: "Other" },
  ];

  function tabStops() {
    return screen.getAllByRole("treeitem").filter((item) => item.tabIndex === 0);
  }

  test("keeps a tab stop when a controlled selection becomes disabled or hidden", () => {
    const { rerender } = render(<TreeView nodes={nodes} selectedId="locked" />);
    const root = screen.getByRole("treeitem", { name: "Workspace" });
    expect(tabStops()).toEqual([root]);
    rerender(<TreeView nodes={nodes} selectedId="file" />);
    expect(tabStops()).toEqual([screen.getByRole("treeitem", { name: "File" })]);
    rerender(<TreeView nodes={nodes} selectedId="file" expandedIds={[]} />);
    expect(tabStops()).toEqual([root]);
    rerender(<TreeView nodes={[{ id: "off", label: "Off", disabled: true }]} />);
    expect(tabStops()).toEqual([]);
  });

  test("navigates through expanded disabled groups without focusing them", () => {
    render(<TreeView nodes={nodes} />);
    const root = screen.getByRole("treeitem", { name: "Workspace" });
    const file = screen.getByRole("treeitem", { name: "File" });
    root.focus();
    fireEvent.keyDown(root, { key: "ArrowRight" });
    expect(document.activeElement).toBe(file);
    fireEvent.keyDown(file, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(root);
    fireEvent.keyDown(root, { key: "ArrowDown" });
    expect(document.activeElement).toBe(file);
    fireEvent.keyDown(file, { key: "End" });
    expect(document.activeElement).toBe(screen.getByRole("treeitem", { name: "Other" }));
  });

  test("expanding a different row does not move the tab stop back to the selection", () => {
    render(<TreeView nodes={folders} defaultSelectedId="root" />);
    const root = screen.getByRole("treeitem", { name: "Root" });
    const docs = screen.getByRole("treeitem", { name: "Docs" });
    root.focus();
    fireEvent.keyDown(root, { key: "ArrowDown" });
    fireEvent.keyDown(docs, { key: "ArrowRight" });
    expect(document.activeElement).toBe(docs);
    expect(tabStops()).toEqual([docs]);
  });

  test("repeated boundary keys reuse the navigation index without scanning the rows", () => {
    let reads = 0;
    const rows = Array.from({ length: 256 }, (_, index) => ({
      id: String(index),
      label: `Item ${index}`,
      get disabled() {
        reads += 1;
        return index % 2 !== 0;
      },
    }));
    render(<TreeView nodes={rows} />);
    const first = screen.getByRole("treeitem", { name: "Item 0" });
    first.focus();
    expect(reads).toBeGreaterThan(0);
    reads = 0;
    for (let i = 0; i < 32; i++) {
      fireEvent.keyDown(first, { key: "ArrowUp" });
    }
    expect(document.activeElement).toBe(first);
    expect(reads).toBe(0);
  });

  test("rejects cyclic input instead of walking a branch indefinitely", () => {
    const branch: TreeViewNode = { id: "loop", label: "Loop" };
    branch.children = [branch];
    expect(() => render(<TreeView nodes={[branch]} />)).toThrow(
      'Duplicate TreeView node id "loop".',
    );
  });

  test("a deep collapsed branch does not consume the call stack", () => {
    let branch: TreeViewNode = { id: "leaf", label: "Leaf" };
    for (let depth = 20_000; depth > 0; depth--) {
      branch = { id: String(depth), label: String(depth), children: [branch] };
    }
    render(<TreeView nodes={[branch]} />);
    expect(screen.getAllByRole("treeitem")).toHaveLength(1);
  });
});
