import * as React from 'react';
import { Button } from '../stable/button.js';
import 'class-variance-authority';
import '../stable/button-variants.js';
import 'class-variance-authority/types';

declare function ReactionGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
type ReactionButtonBaseProps = Omit<React.ComponentProps<typeof Button>, "children"> & {
    active: boolean;
    reaction: React.ReactNode;
    label: string;
};
type ReactionButtonCountProps = {
    count: React.ReactNode;
    countAccessibleLabel: string;
} | {
    count?: undefined;
    countAccessibleLabel?: never;
};
type ReactionButtonProps = ReactionButtonBaseProps & ReactionButtonCountProps;
declare function ReactionButton({ active, count, countAccessibleLabel, reaction, label, className, variant, ...props }: ReactionButtonProps): React.JSX.Element;
type ReactionPickerOption = {
    key: React.Key;
    label: string;
    reaction: React.ReactNode;
    disabled?: boolean;
};
type ReactionPickerProps = Omit<React.ComponentProps<typeof Button>, "children" | "onSelect"> & {
    options: readonly ReactionPickerOption[];
    label: string;
    trigger: React.ReactNode;
    onSelect?: (option: ReactionPickerOption) => void;
};
declare function ReactionPicker({ options, label, trigger, onSelect, ...props }: ReactionPickerProps): React.JSX.Element;

type ReactionGroupProps = React.ComponentProps<typeof ReactionGroup>;

export { ReactionButton, type ReactionButtonProps, ReactionGroup, type ReactionGroupProps, ReactionPicker, type ReactionPickerOption, type ReactionPickerProps };
