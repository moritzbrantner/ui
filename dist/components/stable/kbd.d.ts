import * as React from 'react';

declare function Kbd({ className, ...props }: React.ComponentProps<"kbd">): React.JSX.Element;
declare function KbdGroup({ className, ...props }: React.ComponentProps<"kbd">): React.JSX.Element;

type KbdProps = React.ComponentProps<typeof Kbd>;
type KbdGroupProps = React.ComponentProps<typeof KbdGroup>;

export { Kbd, KbdGroup, type KbdGroupProps, type KbdProps };
