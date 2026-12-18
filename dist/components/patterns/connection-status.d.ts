import * as React from 'react';

type ConnectionStatusState = "connected" | "synced" | "syncing" | "disconnected" | "out-of-sync";
type ConnectionStatusProps = Omit<React.ComponentPropsWithoutRef<"button">, "children"> & {
    status: ConnectionStatusState;
    label?: React.ReactNode;
    detail?: React.ReactNode;
    pending?: boolean;
    onReconnect?: () => void | Promise<void>;
    onSync?: () => void | Promise<void>;
    syncLabel?: React.ReactNode;
    reconnectLabel?: React.ReactNode;
    syncingLabel?: React.ReactNode;
    reconnectingLabel?: React.ReactNode;
};
declare function ConnectionStatus({ status, label, detail, pending, disabled, type, className, onClick, onReconnect, onSync, syncLabel, reconnectLabel, syncingLabel, reconnectingLabel, ...props }: ConnectionStatusProps): React.JSX.Element;

export { ConnectionStatus, type ConnectionStatusProps, type ConnectionStatusState };
