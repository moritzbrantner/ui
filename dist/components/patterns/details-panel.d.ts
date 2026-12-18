import * as React from 'react';
import { BadgeProps } from '../stable/badge.js';
import { DescriptionList } from '../stable/description-list.js';
import { Sheet, SheetContent } from '../stable/sheet.js';
import 'class-variance-authority/types';
import 'class-variance-authority';
import 'radix-ui';

type DetailsPanelBadge = {
    id: string;
    label: React.ReactNode;
    variant?: BadgeProps["variant"];
};
type DetailsPanelItem = {
    id: string;
    term: React.ReactNode;
    detail: React.ReactNode;
};
type DetailsPanelTab = {
    value: string;
    label: React.ReactNode;
    content: React.ReactNode;
    disabled?: boolean;
};
type DetailsPanelProps = Omit<React.ComponentProps<typeof Sheet>, "children"> & {
    trigger?: React.ReactElement;
    title: React.ReactNode;
    description?: React.ReactNode;
    badges?: DetailsPanelBadge[];
    actions?: React.ReactNode;
    items?: DetailsPanelItem[];
    tabs?: DetailsPanelTab[];
    defaultTabValue?: string;
    tabValue?: string;
    onTabValueChange?: (value: string) => void;
    side?: React.ComponentProps<typeof SheetContent>["side"];
    footer?: React.ReactNode;
    children?: React.ReactNode;
    contentProps?: Omit<React.ComponentProps<typeof SheetContent>, "children" | "side">;
};
declare function DetailsPanel({ trigger, title, description, badges, actions, items, tabs, defaultTabValue, tabValue, onTabValueChange, side, footer, children, contentProps, ...props }: DetailsPanelProps): React.JSX.Element;
declare function DetailsPanelBody({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DetailsPanelDescriptionList({ items, className, ...props }: React.ComponentProps<typeof DescriptionList> & {
    items: DetailsPanelItem[];
}): React.JSX.Element;

type DetailsPanelBodyProps = React.ComponentProps<typeof DetailsPanelBody>;
type DetailsPanelDescriptionListProps = React.ComponentProps<typeof DetailsPanelDescriptionList>;

export { DetailsPanel, type DetailsPanelBadge, DetailsPanelBody, type DetailsPanelBodyProps, DetailsPanelDescriptionList, type DetailsPanelDescriptionListProps, type DetailsPanelItem, type DetailsPanelProps, type DetailsPanelTab };
