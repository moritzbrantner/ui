import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

const columns = ["First picture", "Fully loaded", "Downloaded", "Requests", "Saved"] as const;
const runs = [
  { name: "Whole file", values: ["4.2 s", "4.2 s", "18.4 MB", "1", "0 %"] },
  { name: "File order", values: ["1.9 s", "4.4 s", "18.4 MB", "24", "0 %"] },
  { name: "Visible parts first", values: ["0.6 s", "4.5 s", "11.2 MB", "24", "39 %"] },
];

function RunsTable({ stackOnNarrow }: { stackOnNarrow?: boolean }) {
  return (
    <Table stackOnNarrow={stackOnNarrow} aria-label="Loading strategies" className="tabular-nums">
      <TableHeader>
        <TableRow>
          <TableHead>Strategy</TableHead>
          {columns.map((column) => (
            <TableHead key={column} className="text-right">
              {column}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {runs.map(({ name, values }) => (
          <TableRow key={name}>
            <TableHead scope="row">{name}</TableHead>
            {values.map((value, index) => (
              <TableCell key={columns[index]} data-label={columns[index]} className="text-right">
                {value}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={6}>Measured on a 20 Mbit/s connection.</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

const meta = {
  title: "Components/Data Display/Table",
  component: RunsTable,
  tags: ["autodocs", "test"],
} satisfies Meta<typeof RunsTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const StackOnNarrow: Story = {
  args: { stackOnNarrow: true },
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvas }) => {
    const table = canvas.getByRole("table", { name: "Loading strategies" });
    const row = within(table).getByRole("row", { name: /Visible parts first/ });
    const name = within(row).getByRole("rowheader", { name: "Visible parts first" });
    const cell = within(row).getByRole("cell", { name: /0\.6 s/ });

    await expect(within(table).getAllByRole("columnheader")).toHaveLength(6);
    // The story can also be opened on a wide screen, where the table keeps its columns.
    if (!window.matchMedia("(width < 48rem)").matches) return;
    await expect(getComputedStyle(cell, "::before").content).toBe('"First picture"');
    await expect(cell.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      name.getBoundingClientRect().bottom,
    );
    await expect(table.offsetWidth).toBeLessThanOrEqual(window.innerWidth);
  },
};
