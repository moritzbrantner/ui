import * as React from 'react';
import { AvatarProps } from '../stable/avatar.js';
import 'radix-ui';

type MessageStatusState = "sending" | "sent" | "delivered" | "read" | "failed";
type MessageStatusProps = React.ComponentProps<"span"> & {
    state: MessageStatusState;
    label: React.ReactNode;
    detail?: React.ReactNode;
    compact?: boolean;
    icon?: React.ReactNode;
};
declare function MessageStatus({ state, label, detail, compact, icon, className, ...props }: MessageStatusProps): React.JSX.Element;
type ReadReceiptParticipantProps = Omit<AvatarProps, "online"> & {
    label: string;
};
declare function ReadReceiptParticipant({ label, className, ...props }: ReadReceiptParticipantProps): React.JSX.Element;
type ReadReceiptGroupProps = React.ComponentProps<"div"> & {
    maxVisible?: number;
    overflowLabel?: (hiddenCount: number) => string;
};
declare function ReadReceiptGroup({ maxVisible, overflowLabel, className, children, ...props }: ReadReceiptGroupProps): React.JSX.Element;

export { MessageStatus, type MessageStatusProps, type MessageStatusState, ReadReceiptGroup, type ReadReceiptGroupProps, ReadReceiptParticipant, type ReadReceiptParticipantProps };
