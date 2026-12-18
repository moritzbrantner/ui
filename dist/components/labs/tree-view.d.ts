import * as React from 'react';

type TreeViewNode = {
    id: string;
    label: React.ReactNode;
    children?: readonly TreeViewNode[];
    icon?: React.ReactNode;
    description?: React.ReactNode;
    badge?: React.ReactNode;
    disabled?: boolean;
    defaultExpanded?: boolean;
};
type TreeViewProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
    nodes: readonly TreeViewNode[];
    selectedId?: string;
    defaultSelectedId?: string;
    onSelectedIdChange?: (nodeId: string, node: TreeViewNode) => void;
    expandedIds?: readonly string[];
    defaultExpandedIds?: readonly string[];
    onExpandedIdsChange?: (nodeIds: string[], node: TreeViewNode) => void;
    expandOnSelect?: boolean;
    emptyMessage?: React.ReactNode;
};
declare function TreeView({ nodes, selectedId, defaultSelectedId, onSelectedIdChange, expandedIds, defaultExpandedIds, onExpandedIdsChange, expandOnSelect, emptyMessage, className, ...props }: TreeViewProps): React.JSX.Element;

export { TreeView, type TreeViewNode, type TreeViewProps };
