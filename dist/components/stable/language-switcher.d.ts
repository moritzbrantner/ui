import * as React from 'react';
import { DropdownMenu, DropdownMenuContent } from './dropdown-menu.js';
import 'radix-ui';
import '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';

type LanguageSwitcherLanguage = {
    value: string;
    label: string;
    flag: React.ReactNode;
    disabled?: boolean;
};
type LanguageSwitcherProps = Omit<React.ComponentProps<typeof DropdownMenu>, "children"> & {
    languages?: readonly LanguageSwitcherLanguage[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string, language: LanguageSwitcherLanguage) => void;
    disabled?: boolean;
    className?: string;
    contentClassName?: string;
    align?: React.ComponentProps<typeof DropdownMenuContent>["align"];
    sideOffset?: React.ComponentProps<typeof DropdownMenuContent>["sideOffset"];
    placeholder?: string;
    "aria-label"?: string;
};
declare const defaultLanguageSwitcherLanguages: readonly [{
    readonly value: "en";
    readonly label: "English";
    readonly flag: React.JSX.Element;
}, {
    readonly value: "de";
    readonly label: "Deutsch";
    readonly flag: React.JSX.Element;
}, {
    readonly value: "fr";
    readonly label: "Francais";
    readonly flag: React.JSX.Element;
}, {
    readonly value: "es";
    readonly label: "Espanol";
    readonly flag: React.JSX.Element;
}];
declare function LanguageSwitcher({ languages, value, defaultValue, onValueChange, open, defaultOpen, onOpenChange, disabled, className, contentClassName, align, sideOffset, placeholder, "aria-label": ariaLabel, ...props }: LanguageSwitcherProps): React.JSX.Element;

export { LanguageSwitcher, type LanguageSwitcherLanguage, type LanguageSwitcherProps, defaultLanguageSwitcherLanguages };
