import * as React from 'react';
import { Collapsible } from '../stable/collapsible.js';
import 'radix-ui';

type DisclosurePanelProps = Omit<React.ComponentProps<typeof Collapsible>, "children"> & {
    title: React.ReactNode;
    count?: React.ReactNode;
    actions?: React.ReactNode;
    children?: React.ReactNode;
    contentClassName?: string;
};
declare function DisclosurePanel({ title, count, actions, children, className, contentClassName, defaultOpen, ...props }: DisclosurePanelProps): React.JSX.Element;
declare const CollapsibleSection: typeof DisclosurePanel;

type CollapsibleSectionProps = DisclosurePanelProps;

export { CollapsibleSection, type CollapsibleSectionProps, DisclosurePanel, type DisclosurePanelProps };
