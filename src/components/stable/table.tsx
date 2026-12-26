"use client";

import * as React from "react";

import { cn } from "../../lib/cn";

const StackedTableContext = React.createContext(false);

/** The role is written out because the changed `display` of a stacked table can drop it. */
function useStacked(className: string, role: string) {
  return React.useContext(StackedTableContext)
    ? { className, role }
    : { className: undefined, role: undefined };
}

function TableContainer({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="table-container"
      className={cn("relative w-full overflow-x-auto", className)}
      {...props}
    />
  );
}

function Table({
  className,
  stackOnNarrow = false,
  ...props
}: React.ComponentProps<"table"> & {
  /**
   * On screens below the `md` breakpoint, shows each row as a block instead of scrolling sideways. The
   * row name (`<TableHead scope="row">`, or a cell without `data-label`) gets its own line. Every
   * other cell stands below its `data-label`, two in a line. The header row is then only there for
   * screen readers, so it must not hold controls.
   */
  stackOnNarrow?: boolean;
}) {
  return (
    <StackedTableContext.Provider value={stackOnNarrow}>
      <TableContainer>
        <table
          data-slot="table"
          role={stackOnNarrow ? "table" : undefined}
          className={cn(
            "w-full caption-bottom text-sm",
            stackOnNarrow && "max-md:block",
            className,
          )}
          {...props}
        />
      </TableContainer>
    </StackedTableContext.Provider>
  );
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  const stacked = useStacked("max-md:sr-only", "rowgroup");
  return (
    <thead
      data-slot="table-header"
      role={stacked.role}
      className={cn("[&_tr]:border-b", stacked.className, className)}
      {...props}
    />
  );
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  const stacked = useStacked("max-md:block", "rowgroup");
  return (
    <tbody
      data-slot="table-body"
      role={stacked.role}
      className={cn("[&_tr:last-child]:border-0", stacked.className, className)}
      {...props}
    />
  );
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  const stacked = useStacked("max-md:block", "rowgroup");
  return (
    <tfoot
      data-slot="table-footer"
      role={stacked.role}
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        stacked.className,
        className,
      )}
      {...props}
    />
  );
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  const stacked = useStacked(
    "max-md:grid max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-2 max-md:pb-3",
    "row",
  );
  return (
    <tr
      data-slot="table-row"
      role={stacked.role}
      className={cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        stacked.className,
        className,
      )}
      {...props}
    />
  );
}

function TableHead({ className, scope, ...props }: React.ComponentProps<"th">) {
  const stacked = useStacked(
    "max-md:col-span-2 max-md:h-auto max-md:py-2 max-md:text-left max-md:whitespace-normal max-md:wrap-anywhere",
    scope === "row" ? "rowheader" : "columnheader",
  );
  return (
    <th
      data-slot="table-head"
      scope={scope}
      role={stacked.role}
      className={cn(
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        stacked.className,
        className,
      )}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  const stacked = useStacked(
    "max-md:py-0 max-md:text-left max-md:whitespace-normal max-md:wrap-anywhere max-md:not-data-label:col-span-2 max-md:not-data-label:pt-2 max-md:data-label:before:block max-md:data-label:before:text-xs max-md:data-label:before:font-normal max-md:data-label:before:text-muted-foreground max-md:data-label:before:content-[attr(data-label)]",
    "cell",
  );
  return (
    <td
      data-slot="table-cell"
      role={stacked.role}
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        stacked.className,
        className,
      )}
      {...props}
    />
  );
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  const stacked = useStacked("max-md:block", "caption");
  return (
    <caption
      data-slot="table-caption"
      role={stacked.role}
      className={cn("mt-4 text-sm text-muted-foreground", stacked.className, className)}
      {...props}
    />
  );
}

export {
  Table,
  TableContainer,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};

export type TableProps = React.ComponentProps<typeof Table>;
export type TableContainerProps = React.ComponentProps<typeof TableContainer>;
export type TableHeaderProps = React.ComponentProps<typeof TableHeader>;
export type TableBodyProps = React.ComponentProps<typeof TableBody>;
export type TableFooterProps = React.ComponentProps<typeof TableFooter>;
export type TableHeadProps = React.ComponentProps<typeof TableHead>;
export type TableRowProps = React.ComponentProps<typeof TableRow>;
export type TableCellProps = React.ComponentProps<typeof TableCell>;
export type TableCaptionProps = React.ComponentProps<typeof TableCaption>;
