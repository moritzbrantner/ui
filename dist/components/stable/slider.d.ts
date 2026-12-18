import * as React from 'react';
import { Slider as Slider$1 } from 'radix-ui';

type SliderProps = React.ComponentProps<typeof Slider$1.Root> & {
    thumbAriaLabel?: string | readonly string[];
    thumbAriaLabelledBy?: string;
};
declare function Slider({ className, defaultValue, value, min, max, thumbAriaLabel, thumbAriaLabelledBy, ...props }: SliderProps): React.JSX.Element;

export { Slider, type SliderProps };
