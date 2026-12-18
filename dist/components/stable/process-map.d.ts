import * as React from 'react';

type ProcessMapOrientation = "horizontal" | "vertical";
type ProcessMapTone = "default" | "accent" | "success" | "warning" | "danger" | "muted";
type ProcessMapStatus = "pending" | "active" | "done" | "blocked" | "warning";
type ProcessMapStepData = {
    id: string;
    label: React.ReactNode;
    description?: React.ReactNode;
    meta?: React.ReactNode;
    status?: ProcessMapStatus;
    tone?: ProcessMapTone;
    icon?: React.ComponentType<{
        className?: string;
    }>;
};
type ProcessMapProps = React.ComponentProps<"div"> & {
    steps?: readonly ProcessMapStepData[];
    orientation?: ProcessMapOrientation;
};
type ProcessMapStepProps = React.ComponentProps<"div"> & {
    step?: ProcessMapStepData;
};
type ProcessMapConnectorProps = React.ComponentProps<"div"> & {
    orientation?: ProcessMapOrientation;
};
declare function ProcessMap({ steps, orientation, children, className, ...props }: ProcessMapProps): React.JSX.Element;
declare function ProcessMapStep({ step, children, className, ...props }: ProcessMapStepProps): React.JSX.Element;
declare function ProcessMapConnector({ orientation, className, ...props }: ProcessMapConnectorProps): React.JSX.Element;

export { ProcessMap, ProcessMapConnector, type ProcessMapConnectorProps, type ProcessMapOrientation, type ProcessMapProps, ProcessMapStep, type ProcessMapStepData, type ProcessMapStepProps, type ProcessMapTone };
