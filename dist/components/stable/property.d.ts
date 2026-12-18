import * as React from 'react';
import { Field } from './field.js';
import 'class-variance-authority/types';
import 'class-variance-authority';
import './label.js';
import 'radix-ui';

type PropertyRowProps = React.ComponentProps<typeof Field> & {
    label: React.ReactNode;
    htmlFor?: string;
    description?: React.ReactNode;
    descriptionId?: string;
    validationMessage?: React.ReactNode;
    validationId?: string;
};
type PropertySectionProps = Omit<React.ComponentProps<"section">, "title"> & {
    title: React.ReactNode;
    description?: React.ReactNode;
    /** Section-level commands such as reset or add, rendered beside the heading. */
    actions?: React.ReactNode;
} & ({
    collapsible?: false;
    open?: never;
    defaultOpen?: never;
    onOpenChange?: never;
} | {
    collapsible: true;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
});
declare function PropertyRow({ label, htmlFor, description, descriptionId, validationMessage, validationId, orientation, children, className, ...props }: PropertyRowProps): React.JSX.Element;
declare function PropertySection({ title, description, actions, collapsible, open, defaultOpen, onOpenChange, children, className, ...props }: PropertySectionProps): React.JSX.Element;

export { PropertyRow, type PropertyRowProps, PropertySection, type PropertySectionProps };
