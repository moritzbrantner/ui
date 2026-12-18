import * as React from 'react';

type SelectionToolbarProps = React.ComponentProps<"div"> & {
    selectedCount: number;
    totalCount?: number;
    label?: React.ReactNode;
    clearLabel?: string;
    onClearSelection?: () => void;
    sticky?: boolean;
};
declare function SelectionToolbar({ selectedCount, totalCount, label, clearLabel, onClearSelection, sticky, className, children, ...props }: SelectionToolbarProps): React.JSX.Element | null;
declare function SelectionToolbarActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;

type SelectionToolbarActionsProps = React.ComponentProps<typeof SelectionToolbarActions>;

export { SelectionToolbar, SelectionToolbarActions, type SelectionToolbarActionsProps, type SelectionToolbarProps };
