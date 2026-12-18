import * as React from 'react';

declare function VisuallyHidden({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;

type VisuallyHiddenProps = React.ComponentProps<typeof VisuallyHidden>;

export { VisuallyHidden, type VisuallyHiddenProps };
