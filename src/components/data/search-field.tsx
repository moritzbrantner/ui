"use client";

import * as React from "react";
import { SearchIcon, XIcon } from "lucide-react";

import { cn } from "../../lib/cn";
import { Button } from "../stable/button";
import { Input } from "../stable/input";
import { Kbd } from "../stable/kbd";
import { Spinner } from "../stable/spinner";

export type SearchFieldProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onDebouncedValueChange?: (value: string) => void;
  debounceMs?: number;
  placeholder?: string;
  loading?: boolean;
  resultCount?: number;
  shortcut?: React.ReactNode;
  clearLabel?: string;
  inputProps?: Omit<React.ComponentProps<typeof Input>, "value" | "defaultValue" | "onChange">;
};

function SearchField({
  value,
  defaultValue = "",
  onValueChange,
  onDebouncedValueChange,
  debounceMs = 250,
  placeholder = "Search...",
  loading = false,
  resultCount,
  shortcut,
  clearLabel = "Clear search",
  inputProps,
  className,
  ...props
}: SearchFieldProps) {
  const controlled = value !== undefined;
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const searchValue = controlled ? value : internalValue;

  const controlRef = React.useRef<HTMLDivElement>(null);
  const onDebouncedValueChangeRef = React.useRef(onDebouncedValueChange);

  React.useEffect(() => {
    onDebouncedValueChangeRef.current = onDebouncedValueChange;
  }, [onDebouncedValueChange]);

  // Only a new value restarts the delay. An inline callback changes on every parent render, and
  // reporting again for that would loop when the callback itself updates the parent.
  React.useEffect(() => {
    const timeout = window.setTimeout(() => {
      onDebouncedValueChangeRef.current?.(searchValue);
    }, debounceMs);

    return () => window.clearTimeout(timeout);
  }, [debounceMs, searchValue]);

  const setSearchValue = (nextValue: string) => {
    if (!controlled) {
      setInternalValue(nextValue);
    }

    onValueChange?.(nextValue);
  };

  return (
    <div
      data-slot="search-field"
      className={cn("flex min-w-0 flex-wrap items-center gap-2", className)}
      {...props}
    >
      <div ref={controlRef} className="relative min-w-0 flex-1">
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label="Search"
          placeholder={placeholder}
          {...inputProps}
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          className={cn("pr-16 pl-8", inputProps?.className)}
        />
        <div className="absolute top-1/2 right-1.5 flex -translate-y-1/2 items-center gap-1">
          {loading ? <Spinner decorative size="xs" variant="muted" /> : null}
          {searchValue ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label={clearLabel}
              onClick={() => {
                setSearchValue("");
                // This button unmounts with the value, so keep focus in the field.
                controlRef.current?.querySelector("input")?.focus();
              }}
            >
              <XIcon />
            </Button>
          ) : null}
        </div>
      </div>
      {resultCount !== undefined ? (
        <span data-slot="search-field-result-count" className="text-xs text-muted-foreground">
          {resultCount} result{resultCount === 1 ? "" : "s"}
        </span>
      ) : null}
      {shortcut ? (
        <Kbd data-slot="search-field-shortcut" className="shrink-0">
          {shortcut}
        </Kbd>
      ) : null}
    </div>
  );
}

export { SearchField };
