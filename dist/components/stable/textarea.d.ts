import * as React from 'react';

declare function Textarea({ className, ...props }: React.ComponentProps<"textarea">): React.JSX.Element;

type TextareaProps = React.ComponentProps<typeof Textarea>;

export { Textarea, type TextareaProps };
