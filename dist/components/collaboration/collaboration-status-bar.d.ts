import * as React from 'react';
import { ConnectionStatus } from '../patterns/connection-status.js';
export { ConnectionStatusState } from '../patterns/connection-status.js';
import { PresenceGroupProps } from './presence.js';
import '../stable/avatar.js';
import 'radix-ui';

declare function CollaborationStatusBar({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
type CollaborationConnectionProps = React.ComponentProps<typeof ConnectionStatus>;
declare function CollaborationConnection(props: CollaborationConnectionProps): React.JSX.Element;
type CollaborationSyncState = "syncing" | "saved" | "error" | "pending";
type CollaborationSyncStatusProps = React.ComponentProps<"div"> & {
    state: CollaborationSyncState;
    label: React.ReactNode;
    detail?: React.ReactNode;
};
declare function CollaborationSyncStatus({ state, label, detail, className, ...props }: CollaborationSyncStatusProps): React.JSX.Element;
declare function CollaborationParticipants({ className, ...props }: PresenceGroupProps): React.JSX.Element;
declare function CollaborationAction({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;

type CollaborationActionProps = React.ComponentProps<typeof CollaborationAction>;
type CollaborationParticipantsProps = React.ComponentProps<typeof CollaborationParticipants>;
type CollaborationStatusBarProps = React.ComponentProps<typeof CollaborationStatusBar>;

export { CollaborationAction, type CollaborationActionProps, CollaborationConnection, type CollaborationConnectionProps, CollaborationParticipants, type CollaborationParticipantsProps, CollaborationStatusBar, type CollaborationStatusBarProps, type CollaborationSyncState, CollaborationSyncStatus, type CollaborationSyncStatusProps };
