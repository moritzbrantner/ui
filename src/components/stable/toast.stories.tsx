import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "./toast";

const meta = {
  title: "Components/Stable/Toast",
  component: Toast,
  tags: ["autodocs", "test"],
} satisfies Meta<typeof Toast>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Destructive: Story = {
  render: () => (
    <ToastProvider>
      <Toast open variant="destructive">
        <div className="grid gap-1">
          <ToastTitle>Upload failed</ToastTitle>
          <ToastDescription>The connection was lost.</ToastDescription>
        </div>
        <ToastAction altText="Upload again">Retry</ToastAction>
        <ToastClose aria-label="Close" />
      </Toast>
      <ToastViewport className="relative w-[min(24rem,90vw)] p-0" />
    </ToastProvider>
  ),
};
