"use client";

import * as React from "react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";

import { cn } from "../../lib/cn";

const arrowKeys = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);

/**
 * Radix moves the focus one task after an arrow key goes down, and selects the focused item only
 * while the key is still down. A tap that ends before that task would move the focus alone.
 */
function selectAfterQuickTap(event: React.KeyboardEvent<HTMLElement>) {
  if (!arrowKeys.has(event.key)) return;
  const group = event.currentTarget;
  const pressed = event.target;
  const page = group.ownerDocument;
  let released = false;
  const onRelease = () => {
    released = true;
  };
  page.addEventListener("keyup", onRelease, { capture: true, once: true });
  // Queued after the task that moves the focus.
  setTimeout(() => {
    page.removeEventListener("keyup", onRelease, { capture: true });
    const focused = page.activeElement;
    if (!released || focused === pressed || !group.contains(focused)) return;
    if (focused instanceof HTMLElement && focused.matches("[role=radio][aria-checked=false]")) {
      focused.click();
    }
  });
}

function RadioGroup({
  className,
  onKeyDown,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid w-full gap-2", className)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        selectAfterQuickTap(event);
      }}
      {...props}
    />
  );
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "group/radio-group-item peer relative flex size-10 shrink-0 items-center justify-center rounded-full outline-none before:absolute before:top-1/2 before:left-1/2 before:size-4 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:border before:border-input before:bg-transparent focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:before:bg-input/15 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-[state=checked]:text-primary-foreground data-[state=checked]:before:border-primary data-[state=checked]:before:bg-primary dark:data-[state=checked]:before:bg-primary",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="z-10 flex size-4 items-center justify-center"
      >
        <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}

export { RadioGroup, RadioGroupItem };

export type RadioGroupProps = React.ComponentProps<typeof RadioGroup>;
export type RadioGroupItemProps = React.ComponentProps<typeof RadioGroupItem>;
