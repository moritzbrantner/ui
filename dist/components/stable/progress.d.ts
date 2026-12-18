import * as React from 'react';
import { Progress as Progress$1 } from 'radix-ui';

declare const progressSizeClasses: {
    readonly sm: "h-1";
    readonly default: "h-2";
    readonly lg: "h-3";
};
type ProgressProps = React.ComponentProps<typeof Progress$1.Root> & {
    size?: keyof typeof progressSizeClasses;
};
declare function Progress({ className, size, value, ...props }: ProgressProps): React.JSX.Element;

export { Progress, type ProgressProps };
