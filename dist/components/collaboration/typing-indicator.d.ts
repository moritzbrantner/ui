import * as React from 'react';

type TypingIndicatorProps = React.ComponentProps<"div"> & {
    label?: React.ReactNode;
    inline?: boolean;
};
declare function TypingIndicator({ label, inline, className, children, ...props }: TypingIndicatorProps): React.JSX.Element | null;
declare function TypingIndicatorDots({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function TypingIndicatorLabel({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;

type TypingIndicatorDotsProps = React.ComponentProps<typeof TypingIndicatorDots>;
type TypingIndicatorLabelProps = React.ComponentProps<typeof TypingIndicatorLabel>;

export { TypingIndicator, TypingIndicatorDots, type TypingIndicatorDotsProps, TypingIndicatorLabel, type TypingIndicatorLabelProps, type TypingIndicatorProps };
