import * as React from 'react';

declare function TableContainer({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function Table({ className, stackOnNarrow, ...props }: React.ComponentProps<"table"> & {
    /**
     * On screens below the `md` breakpoint, shows each row as a block instead of scrolling sideways. The
     * row name (`<TableHead scope="row">`, or a cell without `data-label`) gets its own line. Every
     * other cell stands below its `data-label`, two in a line. The header row is then only there for
     * screen readers, so it must not hold controls.
     */
    stackOnNarrow?: boolean;
}): React.JSX.Element;
declare function TableHeader({ className, ...props }: React.ComponentProps<"thead">): React.JSX.Element;
declare function TableBody({ className, ...props }: React.ComponentProps<"tbody">): React.JSX.Element;
declare function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">): React.JSX.Element;
declare function TableRow({ className, ...props }: React.ComponentProps<"tr">): React.JSX.Element;
declare function TableHead({ className, scope, ...props }: React.ComponentProps<"th">): React.JSX.Element;
declare function TableCell({ className, ...props }: React.ComponentProps<"td">): React.JSX.Element;
declare function TableCaption({ className, ...props }: React.ComponentProps<"caption">): React.JSX.Element;

type TableProps = React.ComponentProps<typeof Table>;
type TableContainerProps = React.ComponentProps<typeof TableContainer>;
type TableHeaderProps = React.ComponentProps<typeof TableHeader>;
type TableBodyProps = React.ComponentProps<typeof TableBody>;
type TableFooterProps = React.ComponentProps<typeof TableFooter>;
type TableHeadProps = React.ComponentProps<typeof TableHead>;
type TableRowProps = React.ComponentProps<typeof TableRow>;
type TableCellProps = React.ComponentProps<typeof TableCell>;
type TableCaptionProps = React.ComponentProps<typeof TableCaption>;

export { Table, TableBody, type TableBodyProps, TableCaption, type TableCaptionProps, TableCell, type TableCellProps, TableContainer, type TableContainerProps, TableFooter, type TableFooterProps, TableHead, type TableHeadProps, TableHeader, type TableHeaderProps, type TableProps, TableRow, type TableRowProps };
