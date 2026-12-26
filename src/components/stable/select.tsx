"use client";

import * as React from "react";
import { Select as SelectPrimitive } from "radix-ui";

import { cn } from "../../lib/cn";
import { ChevronDownIcon, CheckIcon, ChevronUpIcon } from "lucide-react";

type SelectDropdownOption = {
  label: React.ReactNode;
  value: string;
  disabled?: boolean;
  textValue?: string;
};

type SelectDropdownProps = Omit<
  React.ComponentProps<typeof SelectPrimitive.Root>,
  "children" | "defaultValue" | "onValueChange" | "value"
> & {
  "aria-describedby"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
  contentClassName?: string;
  defaultValue?: string;
  id?: string;
  onValueChange?: (value: string) => void;
  options: SelectDropdownOption[];
  placeholder?: React.ReactNode;
  size?: "sm" | "default";
  value?: string;
};

const emptySelectDropdownValuePrefix = "__moritzbrantner_ui_empty_select_value__";

function Select({ ...props }: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />;
}

function SelectDropdown({
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  className,
  contentClassName,
  defaultValue,
  id,
  name,
  onValueChange,
  options,
  placeholder,
  size = "default",
  value,
  ...props
}: SelectDropdownProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const emptyOptionValues = new Set(
    options
      .map((option, index) => (option.value === "" ? encodeEmptySelectDropdownValue(index) : null))
      .filter((optionValue): optionValue is string => optionValue !== null),
  );
  const selectedValue = encodeSelectDropdownValue(value, options);
  const selectedDefaultValue = encodeSelectDropdownValue(defaultValue, options);
  // Radix would submit the placeholder that stands in for an empty option value.
  const submitsOwnValue = name !== undefined && emptyOptionValues.size > 0;

  const select = (
    <Select
      name={submitsOwnValue ? undefined : name}
      value={selectedValue}
      defaultValue={selectedDefaultValue}
      onValueChange={(nextValue) => {
        const decodedValue = emptyOptionValues.has(nextValue) ? "" : nextValue;
        setInternalValue(decodedValue);
        onValueChange?.(decodedValue);
      }}
      {...props}
    >
      <SelectTrigger
        id={id}
        aria-describedby={ariaDescribedBy}
        aria-invalid={ariaInvalid}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        className={cn("w-full", className)}
        size={size}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className={contentClassName}>
        {options.map((option, index) => (
          <SelectItem
            key={`${option.value}-${index}`}
            value={option.value === "" ? encodeEmptySelectDropdownValue(index) : option.value}
            disabled={option.disabled}
            textValue={option.textValue}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );

  if (!submitsOwnValue) {
    return select;
  }

  return (
    <>
      {select}
      <input
        type="hidden"
        name={name}
        form={props.form}
        disabled={props.disabled}
        value={value ?? internalValue ?? ""}
      />
    </>
  );
}

function encodeSelectDropdownValue(value: string | undefined, options: SelectDropdownOption[]) {
  if (value !== "") {
    return value;
  }

  const emptyOptionIndex = options.findIndex((option) => option.value === "");
  return emptyOptionIndex >= 0 ? encodeEmptySelectDropdownValue(emptyOptionIndex) : value;
}

function encodeEmptySelectDropdownValue(index: number) {
  return `${emptySelectDropdownValuePrefix}${index}`;
}

function SelectGroup({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  );
}

function SelectValue({ ...props }: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default";
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "flex w-fit min-h-9 pointer-coarse:min-h-10 items-center justify-between gap-[var(--ui-control-gap)] rounded-[var(--ui-input-radius,var(--ui-radius-control))] border border-input bg-transparent py-2 pr-2 pl-[var(--ui-input-padding-x,var(--ui-control-padding-x-sm))] text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-[var(--ui-focus-ring-width)] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-[var(--ui-focus-ring-width)] aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-[var(--ui-input-height,var(--ui-control-height-md))] data-[size=sm]:h-9 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-[var(--ui-control-gap)] dark:bg-input/15 dark:hover:bg-input/25 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

type ListboxName = Pick<React.AriaAttributes, "aria-label" | "aria-labelledby">;

/** The name of the trigger that opened the listbox: its ARIA name, or else the text of its label. */
function readTriggerName(listbox: HTMLElement): ListboxName | undefined {
  const triggers = listbox.ownerDocument.querySelectorAll<HTMLButtonElement>(
    "button[role=combobox][aria-controls]",
  );
  const trigger = Array.from(triggers).find(
    (element) => element.getAttribute("aria-controls") === listbox.id,
  );
  if (!trigger) return undefined;
  const labelledBy = trigger.getAttribute("aria-labelledby");
  if (labelledBy) return { "aria-labelledby": labelledBy };
  const label =
    trigger.getAttribute("aria-label") ??
    Array.from(trigger.labels, (element) => element.textContent.trim()).join(" ");
  return label ? { "aria-label": label } : undefined;
}

function SelectContent({
  className,
  children,
  position = "item-aligned",
  align = "center",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  const [triggerName, setTriggerName] = React.useState<ListboxName>();
  // Radix leaves the listbox without a name. The viewport mounts inside it each time it opens.
  const nameListbox = React.useCallback((viewport: HTMLDivElement | null) => {
    const listbox = viewport?.closest<HTMLElement>("[role=listbox]");
    if (listbox) setTriggerName(readTriggerName(listbox));
  }, []);
  const name =
    ariaLabel || ariaLabelledBy
      ? { "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy }
      : triggerName;

  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-align-trigger={position === "item-aligned"}
        // No exit animation: Radix keeps the closed listbox mounted while one runs, and until it
        // unmounts the rest of the page stays aria-hidden and focus stays inside the listbox.
        // Important, because theme hover effects also animate the closed listbox under the pointer.
        className={cn(
          "relative z-50 max-h-(--radix-select-content-available-height) min-w-36 origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-[var(--ui-overlay-radius,var(--ui-radius-overlay))] bg-popover text-popover-foreground shadow-[var(--ui-shadow-surface)] ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-none!",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          className,
        )}
        position={position}
        align={align}
        {...name}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          ref={nameListbox}
          data-position={position}
          className={cn(
            "data-[position=popper]:h-(--radix-select-trigger-height) data-[position=popper]:w-full data-[position=popper]:min-w-(--radix-select-trigger-width)",
            position === "popper" && "",
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("px-1.5 py-1 text-xs text-muted-foreground", className)}
      {...props}
    />
  );
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex min-h-8 w-full cursor-default items-center gap-[var(--ui-control-gap)] rounded-[var(--ui-menu-item-radius,var(--ui-radius-control))] py-[var(--ui-menu-item-padding-y)] pr-8 pl-[var(--ui-menu-item-padding-x)] text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:not-[[data-slot=kbd],[data-slot=kbd]_*]:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className,
      )}
      {...props}
    >
      <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className="pointer-events-none" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpButton>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownButton>
  );
}

export {
  Select,
  SelectDropdown,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
export type { SelectDropdownOption, SelectDropdownProps };

export type SelectProps = React.ComponentProps<typeof Select>;
export type SelectContentProps = React.ComponentProps<typeof SelectContent>;
export type SelectGroupProps = React.ComponentProps<typeof SelectGroup>;
export type SelectItemProps = React.ComponentProps<typeof SelectItem>;
export type SelectLabelProps = React.ComponentProps<typeof SelectLabel>;
export type SelectScrollDownButtonProps = React.ComponentProps<typeof SelectScrollDownButton>;
export type SelectScrollUpButtonProps = React.ComponentProps<typeof SelectScrollUpButton>;
export type SelectSeparatorProps = React.ComponentProps<typeof SelectSeparator>;
export type SelectTriggerProps = React.ComponentProps<typeof SelectTrigger>;
export type SelectValueProps = React.ComponentProps<typeof SelectValue>;
