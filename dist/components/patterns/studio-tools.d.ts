import * as React from 'react';

type MediaTransportProps = React.ComponentProps<"div"> & {
    playing: boolean;
    currentTime: number;
    duration: number;
    onPlayingChange?: (playing: boolean) => void;
    onSeek?: (time: number) => void;
    onStep?: (direction: -1 | 1) => void;
    loop?: boolean;
    onLoopChange?: (loop: boolean) => void;
};
declare function MediaTransport({ playing, currentTime, duration, onPlayingChange, onSeek, onStep, loop, onLoopChange, className, ...props }: MediaTransportProps): React.JSX.Element;
type TimelineSegment = {
    id: React.Key;
    label: React.ReactNode;
    start: number;
    end: number;
    color?: string;
};
type TimelineTrackProps = React.ComponentProps<"div"> & {
    duration: number;
    segments: readonly TimelineSegment[];
    selectedId?: React.Key | null;
    onSelect?: (id: React.Key) => void;
};
declare function TimelineTrack({ duration, segments, selectedId, onSelect, className, ...props }: TimelineTrackProps): React.JSX.Element;
type PlayheadProps = React.ComponentProps<"div"> & {
    position: number;
};
declare function Playhead({ position, className, ...props }: PlayheadProps): React.JSX.Element;
type ScrubberProps = Omit<React.ComponentProps<"input">, "type" | "value" | "onChange"> & {
    value: number;
    onValueChange?: (value: number) => void;
};
declare function Scrubber({ value, onValueChange, className, min, max, step, ...props }: ScrubberProps): React.JSX.Element;
type StudioLayer = {
    id: React.Key;
    label: React.ReactNode;
    visible?: boolean;
    locked?: boolean;
    depth?: number;
};
type LayerStackProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
    layers: readonly StudioLayer[];
    selectedId?: React.Key | null;
    onSelect?: (id: React.Key) => void;
    onVisibilityChange?: (id: React.Key, visible: boolean) => void;
    onLockChange?: (id: React.Key, locked: boolean) => void;
};
declare function LayerStack({ layers, selectedId, onSelect, onVisibilityChange, onLockChange, className, ...props }: LayerStackProps): React.JSX.Element;
type InspectorGroup = {
    id: React.Key;
    label: React.ReactNode;
    content: React.ReactNode;
};
type InspectorPanelProps = React.ComponentProps<"aside"> & {
    title?: React.ReactNode;
    groups: readonly InspectorGroup[];
};
declare function InspectorPanel({ title, groups, className, ...props }: InspectorPanelProps): React.JSX.Element;
type StudioTool = {
    id: string;
    label: string;
    icon?: React.ReactNode;
    shortcut?: string;
};
type ToolShelfProps = React.ComponentProps<"div"> & {
    tools: readonly StudioTool[];
    activeTool?: string | null;
    onToolChange?: (tool: string) => void;
};
declare function ToolShelf({ tools, activeTool, onToolChange, className, ...props }: ToolShelfProps): React.JSX.Element;
type BeforeAfterProps = React.ComponentProps<"div"> & {
    before: React.ReactNode;
    after: React.ReactNode;
    value?: number;
    onValueChange?: (value: number) => void;
    beforeLabel?: string;
    afterLabel?: string;
};
declare function BeforeAfter({ before, after, value, onValueChange, beforeLabel, afterLabel, className, ...props }: BeforeAfterProps): React.JSX.Element;

export { BeforeAfter, type BeforeAfterProps, type InspectorGroup, InspectorPanel, type InspectorPanelProps, LayerStack, type LayerStackProps, MediaTransport, type MediaTransportProps, Playhead, type PlayheadProps, Scrubber, type ScrubberProps, type StudioLayer, type StudioTool, type TimelineSegment, TimelineTrack, type TimelineTrackProps, ToolShelf, type ToolShelfProps };
