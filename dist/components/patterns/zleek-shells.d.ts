import * as React from 'react';

type GlassDockAction = {
    id: string;
    label: string;
    icon?: React.ReactNode;
};
type GlassDockProps = React.ComponentProps<"nav"> & {
    actions: readonly GlassDockAction[];
    activeId?: string | null;
    onAction?: (id: string) => void;
};
declare function GlassDock({ actions, activeId, onAction, className, ...props }: GlassDockProps): React.JSX.Element;
type CommandDeckItem = {
    id: string;
    label: React.ReactNode;
    description?: React.ReactNode;
    shortcut?: React.ReactNode;
    disabled?: boolean;
};
type CommandDeckProps = React.ComponentProps<"div"> & {
    items: readonly CommandDeckItem[];
    onCommand?: (id: string) => void;
};
declare function CommandDeck({ items, onCommand, className, ...props }: CommandDeckProps): React.JSX.Element;
type StatusCapsuleProps = React.ComponentProps<"div"> & {
    status?: "healthy" | "active" | "warning" | "critical";
    label: React.ReactNode;
    detail?: React.ReactNode;
};
declare function StatusCapsule({ status, label, detail, className, ...props }: StatusCapsuleProps): React.JSX.Element;
type LaunchCardProps = React.ComponentProps<"article"> & {
    eyebrow?: React.ReactNode;
    title: React.ReactNode;
    description?: React.ReactNode;
    action?: React.ReactNode;
    media?: React.ReactNode;
};
declare function LaunchCard({ eyebrow, title, description, action, media, className, ...props }: LaunchCardProps): React.JSX.Element;
type QuickSwitcherItem = {
    id: string;
    label: string;
    detail?: React.ReactNode;
};
type QuickSwitcherProps = React.ComponentProps<"div"> & {
    items: readonly QuickSwitcherItem[];
    value?: string | null;
    onValueChange?: (id: string) => void;
    placeholder?: string;
};
declare function QuickSwitcher({ items, value, onValueChange, placeholder, className, ...props }: QuickSwitcherProps): React.JSX.Element;
type HudMetric = {
    id: React.Key;
    label: React.ReactNode;
    value: React.ReactNode;
};
type HudPanelProps = React.ComponentProps<"section"> & {
    title?: React.ReactNode;
    metrics: readonly HudMetric[];
    footer?: React.ReactNode;
};
declare function HudPanel({ title, metrics, footer, className, ...props }: HudPanelProps): React.JSX.Element;

export { CommandDeck, type CommandDeckItem, type CommandDeckProps, GlassDock, type GlassDockAction, type GlassDockProps, type HudMetric, HudPanel, type HudPanelProps, LaunchCard, type LaunchCardProps, QuickSwitcher, type QuickSwitcherItem, type QuickSwitcherProps, StatusCapsule, type StatusCapsuleProps };
