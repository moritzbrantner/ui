import * as React from 'react';

type ThemeMode = "light" | "dark";
type ThemeModeSwitchProps = Omit<React.ComponentPropsWithoutRef<"button">, "children" | "defaultValue" | "onChange" | "value"> & {
    mode?: ThemeMode;
    defaultMode?: ThemeMode;
    onModeChange?: (mode: ThemeMode) => void;
    lightLabel?: string;
    darkLabel?: string;
};
declare function ThemeModeSwitch({ mode, defaultMode, onModeChange, lightLabel, darkLabel, className, disabled, onClick, type, "aria-label": ariaLabel, ...props }: ThemeModeSwitchProps): React.JSX.Element;

export { type ThemeMode, ThemeModeSwitch, type ThemeModeSwitchProps };
