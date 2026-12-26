import * as React from 'react';
import { Select as Select$1 } from 'radix-ui';

type SelectDropdownOption = {
    label: React.ReactNode;
    value: string;
    disabled?: boolean;
    textValue?: string;
};
type SelectDropdownProps = Omit<React.ComponentProps<typeof Select$1.Root>, "children" | "defaultValue" | "onValueChange" | "value"> & {
    "aria-describedby"?: string;
    "aria-invalid"?: React.AriaAttributes["aria-invalid"];
    "aria-label"?: string;
    "aria-labelledby"?: string;
    className?: string;
    contentClassName?: string;
    defaultValue?: string;
    id?: string;
    onValueChange?: (value: string) => void;
    options: SelectDropdownOption[];
    placeholder?: React.ReactNode;
    size?: "sm" | "default";
    value?: string;
};
declare function Select({ ...props }: React.ComponentProps<typeof Select$1.Root>): React.JSX.Element;
declare function SelectDropdown({ "aria-describedby": ariaDescribedBy, "aria-invalid": ariaInvalid, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, className, contentClassName, defaultValue, id, name, onValueChange, options, placeholder, size, value, ...props }: SelectDropdownProps): React.JSX.Element;
declare function SelectGroup({ className, ...props }: React.ComponentProps<typeof Select$1.Group>): React.JSX.Element;
declare function SelectValue({ ...props }: React.ComponentProps<typeof Select$1.Value>): React.JSX.Element;
declare function SelectTrigger({ className, size, children, ...props }: React.ComponentProps<typeof Select$1.Trigger> & {
    size?: "sm" | "default";
}): React.JSX.Element;
declare function SelectContent({ className, children, position, align, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, ...props }: React.ComponentProps<typeof Select$1.Content>): React.JSX.Element;
declare function SelectLabel({ className, ...props }: React.ComponentProps<typeof Select$1.Label>): React.JSX.Element;
declare function SelectItem({ className, children, ...props }: React.ComponentProps<typeof Select$1.Item>): React.JSX.Element;
declare function SelectSeparator({ className, ...props }: React.ComponentProps<typeof Select$1.Separator>): React.JSX.Element;
declare function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof Select$1.ScrollUpButton>): React.JSX.Element;
declare function SelectScrollDownButton({ className, ...props }: React.ComponentProps<typeof Select$1.ScrollDownButton>): React.JSX.Element;

type SelectProps = React.ComponentProps<typeof Select>;
type SelectContentProps = React.ComponentProps<typeof SelectContent>;
type SelectGroupProps = React.ComponentProps<typeof SelectGroup>;
type SelectItemProps = React.ComponentProps<typeof SelectItem>;
type SelectLabelProps = React.ComponentProps<typeof SelectLabel>;
type SelectScrollDownButtonProps = React.ComponentProps<typeof SelectScrollDownButton>;
type SelectScrollUpButtonProps = React.ComponentProps<typeof SelectScrollUpButton>;
type SelectSeparatorProps = React.ComponentProps<typeof SelectSeparator>;
type SelectTriggerProps = React.ComponentProps<typeof SelectTrigger>;
type SelectValueProps = React.ComponentProps<typeof SelectValue>;

export { Select, SelectContent, type SelectContentProps, SelectDropdown, type SelectDropdownOption, type SelectDropdownProps, SelectGroup, type SelectGroupProps, SelectItem, type SelectItemProps, SelectLabel, type SelectLabelProps, type SelectProps, SelectScrollDownButton, type SelectScrollDownButtonProps, SelectScrollUpButton, type SelectScrollUpButtonProps, SelectSeparator, type SelectSeparatorProps, SelectTrigger, type SelectTriggerProps, SelectValue, type SelectValueProps };
