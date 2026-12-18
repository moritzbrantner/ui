import * as React from 'react';

type AngleInputProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
    id?: string;
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    name?: string;
    step?: number;
    nudgeStep?: number;
    disabled?: boolean;
    dialAriaLabel?: string;
    inputAriaLabel?: string;
};
declare function AngleInput({ id, value, defaultValue, onValueChange, name, step, nudgeStep, disabled, dialAriaLabel, inputAriaLabel, className, ...props }: AngleInputProps): React.JSX.Element;

export { AngleInput, type AngleInputProps };
