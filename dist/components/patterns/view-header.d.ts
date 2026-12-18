import * as React from 'react';
import { BadgeProps } from '../stable/badge.js';
import { Breadcrumb } from '../stable/breadcrumb.js';
import { ActionMenuProps } from './action-menu.js';
import 'class-variance-authority/types';
import 'class-variance-authority';
import '../stable/dropdown-menu.js';
import 'radix-ui';
import '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';
import './menu-actions.js';

type ViewHeaderBreadcrumbItem = {
    id: string;
    label: React.ReactNode;
    href?: string;
    current?: boolean;
};
type ViewHeaderBadge = {
    id: string;
    label: React.ReactNode;
    variant?: BadgeProps["variant"];
};
type ViewHeaderTab = {
    value: string;
    label: React.ReactNode;
    disabled?: boolean;
};
type ViewHeaderActionMenuProps = Omit<ActionMenuProps, "trigger"> & {
    triggerLabel?: string;
};
type ViewHeaderProps = React.ComponentProps<"header"> & {
    title: React.ReactNode;
    description?: React.ReactNode;
    eyebrow?: React.ReactNode;
    breadcrumbs?: ViewHeaderBreadcrumbItem[];
    badges?: ViewHeaderBadge[];
    actions?: React.ReactNode;
    actionMenu?: ViewHeaderActionMenuProps;
    tabs?: ViewHeaderTab[];
    activeTab?: string;
    defaultActiveTab?: string;
    onTabChange?: (value: string) => void;
};
declare function ViewHeader({ title, description, eyebrow, breadcrumbs, badges, actions, actionMenu, tabs, activeTab, defaultActiveTab, onTabChange, className, children, ...props }: ViewHeaderProps): React.JSX.Element;
declare function ViewHeaderBreadcrumbs({ items, className, ...props }: React.ComponentProps<typeof Breadcrumb> & {
    items: ViewHeaderBreadcrumbItem[];
}): React.JSX.Element;

type ViewHeaderBreadcrumbsProps = React.ComponentProps<typeof ViewHeaderBreadcrumbs>;

export { ViewHeader, type ViewHeaderActionMenuProps, type ViewHeaderBadge, type ViewHeaderBreadcrumbItem, ViewHeaderBreadcrumbs, type ViewHeaderBreadcrumbsProps, type ViewHeaderProps, type ViewHeaderTab };
