import * as React from 'react';
import { AvatarProps } from '../stable/avatar.js';
import 'radix-ui';

type PresenceState = "online" | "away" | "busy" | "offline";
type PresenceProps = React.ComponentProps<"div"> & {
    status: PresenceState;
    statusLabel: React.ReactNode;
};
declare function Presence({ status, statusLabel, className, children, ...props }: PresenceProps): React.JSX.Element;
type PresenceAvatarProps = Omit<AvatarProps, "online"> & {
    status: PresenceState;
    statusLabel: string;
};
declare function PresenceAvatar({ status, statusLabel, className, ...props }: PresenceAvatarProps): React.JSX.Element;
type PresenceIndicatorProps = Omit<React.ComponentProps<"span">, "aria-label"> & {
    status: PresenceState;
    label: string;
};
declare function PresenceIndicator({ status, label, className, ...props }: PresenceIndicatorProps): React.JSX.Element;
type PresenceGroupParticipant = Omit<PresenceAvatarProps, "statusLabel"> & {
    id: React.Key;
    statusLabel: string;
};
type PresenceGroupProps = Omit<React.ComponentProps<"div">, "children"> & {
    participants: readonly PresenceGroupParticipant[];
    maxVisible?: number;
    overflowLabel?: (hiddenCount: number) => string;
};
declare function PresenceGroup({ participants, maxVisible, overflowLabel, className, ...props }: PresenceGroupProps): React.JSX.Element;
type PresenceCountProps = Omit<React.ComponentProps<"span">, "children"> & {
    count: number;
};
declare function PresenceCount({ count, className, ...props }: PresenceCountProps): React.JSX.Element;

export { Presence, PresenceAvatar, type PresenceAvatarProps, PresenceCount, type PresenceCountProps, PresenceGroup, type PresenceGroupParticipant, type PresenceGroupProps, PresenceIndicator, type PresenceIndicatorProps, type PresenceProps, type PresenceState };
