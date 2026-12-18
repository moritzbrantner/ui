import * as React from 'react';
import { AvatarProps } from '../stable/avatar.js';
import 'radix-ui';

type CollaborationTone = "primary" | "warning" | "destructive";
declare function CollaborationOverlay({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
type LiveCursorProps = Omit<React.ComponentProps<"div">, "children"> & {
    x: number;
    y: number;
    label: string;
    avatar?: AvatarProps;
    content?: React.ReactNode;
    tone?: CollaborationTone;
};
declare function LiveCursor({ x, y, label, avatar, content, tone, className, style, ...props }: LiveCursorProps): React.JSX.Element;
type RemoteSelectionBounds = {
    x: number;
    y: number;
    width: number;
    height: number;
};
type RemoteSelectionProps = Omit<React.ComponentProps<"div">, "children"> & {
    bounds: RemoteSelectionBounds;
    label: string;
    tone?: CollaborationTone;
};
declare function RemoteSelection({ bounds, label, tone, className, style, ...props }: RemoteSelectionProps): React.JSX.Element;

type CollaborationOverlayProps = React.ComponentProps<typeof CollaborationOverlay>;

export { CollaborationOverlay, type CollaborationOverlayProps, type CollaborationTone, LiveCursor, type LiveCursorProps, RemoteSelection, type RemoteSelectionBounds, type RemoteSelectionProps };
