import * as React from 'react';
import { Input } from '../stable/input.js';

type SearchFieldProps = Omit<React.ComponentProps<"div">, "onChange"> & {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    onDebouncedValueChange?: (value: string) => void;
    debounceMs?: number;
    placeholder?: string;
    loading?: boolean;
    resultCount?: number;
    shortcut?: React.ReactNode;
    clearLabel?: string;
    inputProps?: Omit<React.ComponentProps<typeof Input>, "value" | "defaultValue" | "onChange">;
};
declare function SearchField({ value, defaultValue, onValueChange, onDebouncedValueChange, debounceMs, placeholder, loading, resultCount, shortcut, clearLabel, inputProps, className, ...props }: SearchFieldProps): React.JSX.Element;

export { SearchField, type SearchFieldProps };
