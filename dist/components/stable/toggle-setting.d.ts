import * as React from 'react';
import { Switch } from './switch.js';
import 'radix-ui';

type ToggleSettingProps = Omit<React.ComponentProps<"div">, "title"> & {
    id?: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    detail?: React.ReactNode;
    checked?: boolean;
    defaultChecked?: boolean;
    disabled?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    switchProps?: Omit<React.ComponentProps<typeof Switch>, "id" | "checked" | "defaultChecked" | "disabled" | "onCheckedChange">;
};
declare function ToggleSetting({ id, title, description, detail, checked, defaultChecked, disabled, onCheckedChange, switchProps, className, ...props }: ToggleSettingProps): React.JSX.Element;

export { ToggleSetting, type ToggleSettingProps };
