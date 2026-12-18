import * as React from 'react';
import { HTMLMotionProps } from 'motion/react';

type MorphingDialogProps = Omit<React.ComponentProps<"div">, "title"> & {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    trigger: React.ReactNode;
    title: React.ReactNode;
    description?: React.ReactNode;
    actions?: React.ReactNode;
};
declare function MorphingDialog({ open, defaultOpen, onOpenChange, trigger, title, description, actions, className, children, ...props }: MorphingDialogProps): React.JSX.Element;
type KineticListItem = {
    id: string;
    content: React.ReactNode;
};
type KineticListProps = React.ComponentProps<"div"> & {
    items: readonly KineticListItem[];
    renderItem?: (item: KineticListItem) => React.ReactNode;
};
declare function KineticList({ items, renderItem, className, ...props }: KineticListProps): React.JSX.Element;
type SpatialSegment = {
    id: string;
    label: React.ReactNode;
};
type SpatialSegmentedControlProps = React.ComponentProps<"div"> & {
    items: readonly SpatialSegment[];
    value: string;
    onValueChange?: (value: string) => void;
};
declare function SpatialSegmentedControl({ items, value, onValueChange, className, ...props }: SpatialSegmentedControlProps): React.JSX.Element;
type ExpandingCardProps = Omit<HTMLMotionProps<"article">, "children" | "title"> & {
    children?: React.ReactNode;
    expanded?: boolean;
    defaultExpanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    title: React.ReactNode;
    summary?: React.ReactNode;
    actions?: React.ReactNode;
};
declare function ExpandingCard({ expanded, defaultExpanded, onExpandedChange, title, summary, actions, className, children, ...props }: ExpandingCardProps): React.JSX.Element;
type KineticBreadcrumb = {
    id: string;
    label: React.ReactNode;
};
type KineticBreadcrumbsProps = React.ComponentProps<"nav"> & {
    items: readonly KineticBreadcrumb[];
    onSelect?: (id: string) => void;
};
declare function KineticBreadcrumbs({ items, onSelect, className, ...props }: KineticBreadcrumbsProps): React.JSX.Element;
type PanelStackItem = {
    id: string;
    title: React.ReactNode;
    content: React.ReactNode;
};
type PanelStackProps = React.ComponentProps<"div"> & {
    panels: readonly PanelStackItem[];
    activeIndex: number;
    onActiveIndexChange?: (index: number) => void;
};
declare function PanelStack({ panels, activeIndex, onActiveIndexChange, className, ...props }: PanelStackProps): React.JSX.Element;

export { ExpandingCard, type ExpandingCardProps, type KineticBreadcrumb, KineticBreadcrumbs, type KineticBreadcrumbsProps, KineticList, type KineticListItem, type KineticListProps, MorphingDialog, type MorphingDialogProps, PanelStack, type PanelStackItem, type PanelStackProps, type SpatialSegment, SpatialSegmentedControl, type SpatialSegmentedControlProps };
