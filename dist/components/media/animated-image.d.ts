import * as React from 'react';

type AnimatedImageProps = Omit<React.ComponentProps<"div">, "children"> & {
    alt: string;
    animatedSrc?: string;
    focusOn?: boolean;
    hoverOn?: boolean;
    hoverSrc?: string;
    loop?: boolean;
    onPlaybackChange?: (playing: boolean) => void;
    playDelayMs?: number;
    preload?: boolean;
    src?: string;
    staticSrc?: string;
};
declare function AnimatedImage({ alt, animatedSrc, className, focusOn, hoverOn, hoverSrc, loop, onBlur, onFocus, onMouseEnter, onMouseLeave, onPlaybackChange, playDelayMs, preload, src, staticSrc, tabIndex, ...props }: AnimatedImageProps): React.JSX.Element;

export { AnimatedImage, type AnimatedImageProps };
