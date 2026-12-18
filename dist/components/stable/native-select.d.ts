import * as React from 'react';

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
    size?: "sm" | "default";
};
declare function NativeSelect({ className, size, ...props }: NativeSelectProps): React.JSX.Element;
declare function NativeSelectOption({ ...props }: React.ComponentProps<"option">): React.JSX.Element;
declare function NativeSelectOptGroup({ className, ...props }: React.ComponentProps<"optgroup">): React.JSX.Element;

type NativeSelectOptGroupProps = React.ComponentProps<typeof NativeSelectOptGroup>;
type NativeSelectOptionProps = React.ComponentProps<typeof NativeSelectOption>;

export { NativeSelect, NativeSelectOptGroup, type NativeSelectOptGroupProps, NativeSelectOption, type NativeSelectOptionProps, type NativeSelectProps };
