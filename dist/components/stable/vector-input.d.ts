import * as React from 'react';
import { NumericInputProps } from './numeric-input.js';

type Vector2 = readonly [number, number];
type Vector3 = readonly [number, number, number];
type VectorInputProps = Omit<React.ComponentProps<"div">, "onChange"> & Pick<NumericInputProps, "unit" | "step" | "smallStep" | "largeStep" | "min" | "max" | "displayPrecision" | "disabled" | "readOnly"> & {
    label: string;
};
type Vector2InputProps = VectorInputProps & {
    value: Vector2;
    onValueChange: (value: Vector2) => void;
};
type Vector3InputProps = VectorInputProps & {
    value: Vector3;
    onValueChange: (value: Vector3) => void;
};
declare function Vector2Input({ value, onValueChange, ...props }: Vector2InputProps): React.JSX.Element;
declare function Vector3Input({ value, onValueChange, ...props }: Vector3InputProps): React.JSX.Element;

export { type Vector2, Vector2Input, type Vector2InputProps, type Vector3, Vector3Input, type Vector3InputProps };
