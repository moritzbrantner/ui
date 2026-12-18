import * as React from 'react';

type CelebrationCalloutTone = "celebratory" | "primary" | "success" | "info" | "warning";
type CelebrationCalloutProps = React.ComponentPropsWithoutRef<"div"> & {
    title: React.ReactNode;
    description?: React.ReactNode;
    icon?: React.ReactNode;
    action?: React.ReactNode;
    secondaryAction?: React.ReactNode;
    progress?: number;
    tone?: CelebrationCalloutTone;
};
declare function CelebrationCallout({ title, description, icon, action, secondaryAction, progress, tone, className, style, ...props }: CelebrationCalloutProps): React.JSX.Element;

export { CelebrationCallout, type CelebrationCalloutProps, type CelebrationCalloutTone };
