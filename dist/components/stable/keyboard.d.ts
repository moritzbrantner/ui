import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { VariantProps } from 'class-variance-authority';
import { H as HotkeyCombination } from '../../hotkey-shortcuts-CLZ51tj4.js';

declare const keyboardVariants: (props?: ({
    size?: "default" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const keyboardKeyVariants: (props?: ({
    size?: "default" | "sm" | "lg" | null | undefined;
    tone?: "default" | "muted" | "accent" | "danger" | null | undefined;
    align?: "center" | "end" | "start" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type KeyboardSize = NonNullable<VariantProps<typeof keyboardVariants>["size"]>;
type KeyboardKeyTone = NonNullable<VariantProps<typeof keyboardKeyVariants>["tone"]>;
type KeyboardKeyAlign = NonNullable<VariantProps<typeof keyboardKeyVariants>["align"]>;
type KeyboardHotkey = HotkeyCombination | readonly HotkeyCombination[];
type KeyboardKeyBaseProps = VariantProps<typeof keyboardKeyVariants> & {
    hint?: React.ReactNode;
    hotkey?: KeyboardHotkey;
    span?: number;
    pressed?: boolean;
};
type KeyboardKeyProps = React.ComponentProps<"button"> & KeyboardKeyBaseProps;
type KeyboardKeyDefinition = Omit<KeyboardKeyProps, "children"> & {
    label: React.ReactNode;
};
type KeyboardRowDefinition = {
    id?: string;
    keys: readonly KeyboardKeyDefinition[];
    className?: string;
};
type KeyboardProps = React.ComponentProps<"div"> & VariantProps<typeof keyboardVariants> & {
    rows?: readonly KeyboardRowDefinition[];
};
declare function Keyboard({ className, size, rows, children, ...props }: KeyboardProps): React.JSX.Element;
declare function KeyboardRow({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function KeyboardKey({ className, children, hint, hotkey, span, tone, align, pressed, disabled, style, type, ...props }: KeyboardKeyProps): React.JSX.Element;

type KeyboardRowProps = React.ComponentProps<typeof KeyboardRow>;

export { Keyboard, type KeyboardHotkey, KeyboardKey, type KeyboardKeyAlign, type KeyboardKeyDefinition, type KeyboardKeyProps, type KeyboardKeyTone, type KeyboardProps, KeyboardRow, type KeyboardRowDefinition, type KeyboardRowProps, type KeyboardSize };
