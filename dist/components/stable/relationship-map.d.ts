import * as React from 'react';

type RelationshipMapEdgeKind = "default" | "dependency" | "blocking" | "success" | "risk";
type RelationshipMapDirection = "forward" | "backward" | "both" | "none";
type RelationshipMapTone = "default" | "accent" | "success" | "warning" | "danger" | "muted";
type RelationshipMapPoint = {
    x: number;
    y: number;
};
type RelationshipMapNode = {
    id: string;
    label: React.ReactNode;
    description?: React.ReactNode;
    group?: React.ReactNode;
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    tone?: RelationshipMapTone;
};
type RelationshipMapEdge = {
    id: string;
    source: string;
    target: string;
    label?: React.ReactNode;
    kind?: RelationshipMapEdgeKind;
    direction?: RelationshipMapDirection;
    points?: RelationshipMapPoint[];
};
type RelationshipMapProps = Omit<React.ComponentProps<"figure">, "children"> & {
    nodes: readonly RelationshipMapNode[];
    edges?: readonly RelationshipMapEdge[];
    ariaLabel?: string;
    caption?: React.ReactNode;
    emptyMessage?: React.ReactNode;
    padding?: number;
    autoLayoutColumns?: number;
};
declare function RelationshipMap({ nodes, edges, ariaLabel, caption, emptyMessage, padding, autoLayoutColumns, className, ...props }: RelationshipMapProps): React.JSX.Element;

export { RelationshipMap, type RelationshipMapEdge, type RelationshipMapEdgeKind, type RelationshipMapNode, type RelationshipMapProps };
