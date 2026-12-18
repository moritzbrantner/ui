import * as React from 'react';

type SettingsSectionProps = Omit<React.ComponentProps<"section">, "title"> & {
    title: React.ReactNode;
    description?: React.ReactNode;
    actions?: React.ReactNode;
};
declare function SettingsSection({ title, description, actions, className, children, ...props }: SettingsSectionProps): React.JSX.Element;
type ProductEmptyStateProps = Omit<React.ComponentProps<"section">, "title"> & {
    icon?: React.ReactNode;
    title: React.ReactNode;
    description?: React.ReactNode;
    action?: React.ReactNode;
    secondaryAction?: React.ReactNode;
};
declare function ProductEmptyState({ icon, title, description, action, secondaryAction, className, ...props }: ProductEmptyStateProps): React.JSX.Element;
type ProductFormActionsProps = React.ComponentProps<"div"> & {
    primary?: React.ReactNode;
    secondary?: React.ReactNode;
    tertiary?: React.ReactNode;
    sticky?: boolean;
};
declare function ProductFormActions({ primary, secondary, tertiary, sticky, className, ...props }: ProductFormActionsProps): React.JSX.Element;
type InlineEditProps = Omit<React.ComponentProps<"div">, "onChange"> & {
    value: string;
    onChange?: (value: string) => void;
    onCommit?: (value: string) => void;
    label?: string;
    placeholder?: string;
};
declare function InlineEdit({ value, onChange, onCommit, label, placeholder, className, ...props }: InlineEditProps): React.JSX.Element;
type ResponsiveToolbarProps = React.ComponentProps<"div"> & {
    primary?: React.ReactNode;
    secondary?: React.ReactNode;
    overflow?: React.ReactNode;
};
declare function ResponsiveToolbar({ primary, secondary, overflow, className, ...props }: ResponsiveToolbarProps): React.JSX.Element;
type ResourceCardProps = Omit<React.ComponentProps<"article">, "title"> & {
    title: React.ReactNode;
    description?: React.ReactNode;
    meta?: React.ReactNode;
    media?: React.ReactNode;
    actions?: React.ReactNode;
    href?: string;
};
declare function ResourceCard({ title, description, meta, media, actions, href, className, ...props }: ResourceCardProps): React.JSX.Element;

export { InlineEdit, type InlineEditProps, ProductEmptyState, type ProductEmptyStateProps, ProductFormActions, type ProductFormActionsProps, ResourceCard, type ResourceCardProps, ResponsiveToolbar, type ResponsiveToolbarProps, SettingsSection, type SettingsSectionProps };
