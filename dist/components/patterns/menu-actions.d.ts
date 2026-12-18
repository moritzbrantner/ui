import * as React from 'react';

type MenuActionSelectHandler<TItem extends MenuActionItem = MenuActionItem> = (id: string, item: TItem) => void;
type MenuActionBase = {
    id: string;
    label: React.ReactNode;
    description?: React.ReactNode;
    icon?: React.ReactNode;
    disabled?: boolean;
};
type MenuActionCommandItem = MenuActionBase & {
    type?: "item";
    destructive?: boolean;
    shortcut?: string | React.ReactNode;
    href?: string;
    linkProps?: Omit<React.ComponentPropsWithoutRef<"a">, "children" | "href">;
    closeOnSelect?: boolean;
    onSelect?: MenuActionSelectHandler<MenuActionCommandItem>;
};
type MenuActionCheckboxItem = MenuActionBase & {
    type: "checkbox";
    checked?: boolean;
    shortcut?: string | React.ReactNode;
    onCheckedChange?: (checked: boolean, id: string, item: MenuActionCheckboxItem) => void;
};
type MenuActionRadioOption = MenuActionBase & {
    value: string;
};
type MenuActionRadioGroupItem = {
    id: string;
    type: "radio-group";
    label?: React.ReactNode;
    value?: string;
    options: MenuActionRadioOption[];
    onValueChange?: (value: string, id: string, item: MenuActionRadioGroupItem) => void;
};
type MenuActionLabelItem = {
    id: string;
    type: "label";
    label: React.ReactNode;
    description?: React.ReactNode;
};
type MenuActionSeparatorItem = {
    id: string;
    type: "separator";
};
type MenuActionCustomItem = {
    id: string;
    type: "custom";
    render: (context: MenuActionRenderContext) => React.ReactNode;
};
type MenuActionItem = MenuActionCommandItem | MenuActionCheckboxItem | MenuActionRadioGroupItem | MenuActionLabelItem | MenuActionSeparatorItem | MenuActionCustomItem;
type MenuActionRenderContext = {
    variant: "dropdown" | "context" | "sheet";
    close: () => void;
};
declare function getMenuActionItemText(item: MenuActionItem): string | undefined;
declare function isMenuActionItemDisabled(item: MenuActionItem): boolean;

export { type MenuActionBase, type MenuActionCheckboxItem, type MenuActionCommandItem, type MenuActionCustomItem, type MenuActionItem, type MenuActionLabelItem, type MenuActionRadioGroupItem, type MenuActionRadioOption, type MenuActionRenderContext, type MenuActionSelectHandler, type MenuActionSeparatorItem, getMenuActionItemText, isMenuActionItemDisabled };
