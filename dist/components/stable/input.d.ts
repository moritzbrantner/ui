import * as React from 'react';

declare function Input({ className, type, ...props }: React.ComponentProps<"input">): React.JSX.Element;

type InputProps = React.ComponentProps<typeof Input>;

export { Input, type InputProps };
