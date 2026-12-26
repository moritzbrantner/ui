import * as React from 'react';

type NumericInputProps = Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange" | "type" | "min" | "max" | "step"> & {
    value?: number | null;
    defaultValue?: number | null;
    onValueChange?: (value: number) => void;
    unit?: string;
    step?: number;
    smallStep?: number;
    largeStep?: number;
    min?: number;
    max?: number;
    displayPrecision?: number;
    inputClassName?: string;
};
declare function NumericInput({ value, defaultValue, onValueChange, unit, step, smallStep, largeStep, min, max, displayPrecision, name, form, disabled, readOnly, className, inputClassName, inputMode, onFocus, onBlur, onKeyDown, ...props }: NumericInputProps): React.JSX.Element;

export { NumericInput, type NumericInputProps };
