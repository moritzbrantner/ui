import * as React from 'react';
import { Direction } from 'radix-ui';

declare function DirectionProvider({ dir, direction, children, ...props }: React.ComponentProps<typeof Direction.DirectionProvider> & {
    direction?: React.ComponentProps<typeof Direction.DirectionProvider>["dir"];
}): React.JSX.Element;
declare const useDirection: typeof Direction.useDirection;

type DirectionProviderProps = React.ComponentProps<typeof DirectionProvider>;

export { DirectionProvider, type DirectionProviderProps, useDirection };
