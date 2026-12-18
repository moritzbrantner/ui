import * as React from 'react';

type NavbarItem = {
    id: string;
    label: React.ReactNode;
    href?: string;
    description?: React.ReactNode;
    icon?: React.ReactNode;
    badge?: React.ReactNode;
    meta?: React.ReactNode;
    active?: boolean;
    disabled?: boolean;
    onSelect?: () => void;
};
type NavbarGroup = {
    id: string;
    label: React.ReactNode;
    eyebrow?: React.ReactNode;
    description?: React.ReactNode;
    icon?: React.ReactNode;
    items: NavbarItem[];
};
type NavbarVariant = "mobile" | "web" | "desktop";
type NavbarResponsiveVariant = NavbarVariant | "auto";
type NavbarRenderLinkProps = NavbarItem & {
    className: string;
    children: React.ReactNode;
    "aria-current"?: "page";
    onClick: () => void;
};
type NavbarProps = Omit<React.ComponentPropsWithoutRef<"nav">, "children"> & {
    brand: React.ReactNode;
    groups: NavbarGroup[];
    actions?: React.ReactNode;
    actionSlot?: React.ReactNode;
    variant?: NavbarResponsiveVariant;
    activeItemId?: string;
    activeGroupId?: string;
    defaultOpenGroupId?: string | null;
    openGroupId?: string | null;
    onOpenGroupChange?: (groupId: string | null) => void;
    onNavigate?: (item: NavbarItem, group: NavbarGroup) => void;
    renderLink?: (props: NavbarRenderLinkProps) => React.ReactNode;
};
type NavbarActionGroupProps = React.ComponentPropsWithoutRef<"div">;
declare function NavbarActionGroup({ className, ...props }: NavbarActionGroupProps): React.JSX.Element;
declare function Navbar({ brand, groups, actions, actionSlot, variant, activeItemId, activeGroupId, defaultOpenGroupId, openGroupId, onOpenGroupChange, onNavigate, renderLink, className, "aria-label": ariaLabel, ...props }: NavbarProps): React.JSX.Element;

export { Navbar, NavbarActionGroup, type NavbarActionGroupProps, type NavbarGroup, type NavbarItem, type NavbarProps, type NavbarRenderLinkProps, type NavbarResponsiveVariant, type NavbarVariant };
