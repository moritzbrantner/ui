import * as React from 'react';

type TagInputProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    placeholder?: string;
    inputLabel?: string;
    addLabel?: string;
    removeLabel?: (tag: string) => string;
    name?: string;
    disabled?: boolean;
    maxTags?: number;
    allowDuplicates?: boolean;
    addOnBlur?: boolean;
    normalizeTag?: (tag: string) => string;
    validateTag?: (tag: string, tags: string[]) => boolean;
    inputProps?: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "disabled">;
};
declare function TagInput({ value, defaultValue, onValueChange, placeholder, inputLabel, addLabel, removeLabel, name, disabled, maxTags, allowDuplicates, addOnBlur, normalizeTag, validateTag, inputProps, className, ...props }: TagInputProps): React.JSX.Element;

export { TagInput, type TagInputProps };
