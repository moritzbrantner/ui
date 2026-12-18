import * as React from 'react';
import { GroupImperativeHandle } from 'react-resizable-panels';
import { ResizablePanelGroup } from '../stable/resizable.js';

type WorkbenchPanelSide = "left" | "right" | "bottom";
type WorkbenchDockPanel = {
    id: string;
    label: string;
    content: React.ReactNode;
};
type WorkbenchDocking = {
    panels: readonly WorkbenchDockPanel[];
    positions: Readonly<Record<string, WorkbenchPanelSide>>;
    onPositionsChange?: (positions: Record<string, WorkbenchPanelSide>) => void;
    activePanels?: Partial<Record<WorkbenchPanelSide, string>>;
    onActivePanelChange?: (side: WorkbenchPanelSide, panelId: string) => void;
};
type WorkbenchPanelGroupProps = Pick<React.ComponentProps<typeof ResizablePanelGroup>, "defaultLayout" | "onLayoutChanged" | "groupRef">;
type WorkbenchPanelGroupHandle = GroupImperativeHandle;
type WorkbenchLayoutProps = React.ComponentProps<"div"> & {
    toolbar?: React.ReactNode;
    leftPanel?: React.ReactNode;
    rightPanel?: React.ReactNode;
    bottomPanel?: React.ReactNode;
    children: React.ReactNode;
    leftPanelDefaultSize?: number;
    rightPanelDefaultSize?: number;
    bottomPanelDefaultSize?: number;
    collapsiblePanels?: boolean;
    docking?: WorkbenchDocking;
    horizontalGroup?: WorkbenchPanelGroupProps;
    verticalGroup?: WorkbenchPanelGroupProps;
};
type WorkbenchPanelProps = React.ComponentProps<"div"> & {
    side?: WorkbenchPanelSide;
};
declare function WorkbenchLayout({ id, toolbar, leftPanel, rightPanel, bottomPanel, children, leftPanelDefaultSize, rightPanelDefaultSize, bottomPanelDefaultSize, collapsiblePanels, docking, horizontalGroup, verticalGroup, className, ...props }: WorkbenchLayoutProps): React.JSX.Element;
declare function WorkbenchPanel({ side, className, ...props }: WorkbenchPanelProps): React.JSX.Element;
declare function WorkbenchCanvas({ className, ...props }: React.ComponentProps<"main">): React.JSX.Element;
declare function WorkbenchToolbar({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;

type WorkbenchCanvasProps = React.ComponentProps<typeof WorkbenchCanvas>;
type WorkbenchToolbarProps = React.ComponentProps<typeof WorkbenchToolbar>;

export { WorkbenchCanvas, type WorkbenchCanvasProps, type WorkbenchDockPanel, type WorkbenchDocking, WorkbenchLayout, type WorkbenchLayoutProps, WorkbenchPanel, type WorkbenchPanelGroupHandle, type WorkbenchPanelGroupProps, type WorkbenchPanelProps, type WorkbenchPanelSide, WorkbenchToolbar, type WorkbenchToolbarProps };
