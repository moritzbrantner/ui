import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen } from "storybook/test";

import { Button } from "./button";
import { Card, CardContent } from "./card";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { Kbd, KbdGroup } from "./kbd";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

function Shortcut({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-2 text-sm">
      {label}
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </span>
  );
}

const meta = {
  title: "Components/Stable/Kbd",
  component: Kbd,
  tags: ["autodocs", "test"],
  // The overlays are open, so each story needs its own frame on the docs page.
  parameters: { docs: { story: { inline: false, height: "480px" } } },
} satisfies Meta<typeof Kbd>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Every surface that is open beside the page. The first menu item is highlighted. */
export const Surfaces: Story = {
  render: () => (
    <div className="grid w-72 justify-items-start gap-4 pb-72">
      <Shortcut label="Page" />
      <Card className="w-full">
        <CardContent>
          <Shortcut label="Card" />
        </CardContent>
      </Card>
      <TooltipProvider>
        <Tooltip open>
          <TooltipTrigger asChild>
            <Button variant="outline">Tooltip</Button>
          </TooltipTrigger>
          <TooltipContent side="right">
            Undo <Kbd>Ctrl Z</Kbd>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <Popover open>
        <PopoverTrigger asChild>
          <Button variant="outline">Popover</Button>
        </PopoverTrigger>
        <PopoverContent
          side="right"
          className="w-auto"
          aria-label="Popover"
          onOpenAutoFocus={(event) => event.preventDefault()}
        >
          <Shortcut label="Search" />
        </PopoverContent>
      </Popover>
      <DropdownMenu open modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Menu</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="bottom" align="start" className="w-56" aria-label="Menu">
          {["Copy", "Paste"].map((label) => (
            <DropdownMenuItem key={label}>
              {label}
              <DropdownMenuShortcut>
                <Kbd>{label[0]}</Kbd>
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          ))}
          <DropdownMenuItem variant="destructive">
            Delete
            <DropdownMenuShortcut>
              <Kbd>Del</Kbd>
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  ),
  play: async () => {
    const item = await screen.findByRole("menuitem", { name: /Copy/ });
    item.focus();
    await expect(item).toHaveFocus();
  },
};

export const InDialog: Story = {
  render: () => (
    <Dialog open>
      <DialogTrigger asChild>
        <Button variant="outline">Keyboard shortcuts</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Keyboard shortcuts</DialogTitle>
        <DialogDescription>Works on every page.</DialogDescription>
        <Shortcut label="Search" />
      </DialogContent>
    </Dialog>
  ),
};
