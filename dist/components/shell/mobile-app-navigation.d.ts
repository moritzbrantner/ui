import * as React from 'react';
import { MobileSlideContent } from '../stable/mobile-slide.js';
import { NavbarGroup, NavbarItem } from './navbar.js';
import 'vaul';

type MobileAppNavigationTabItem = NavbarItem & {
    groupId?: string;
    ariaLabel?: string;
};
type MobileAppNavigationRenderLinkProps = MobileAppNavigationTabItem & {
    className: string;
    children: React.ReactNode;
    placement: "tab" | "drawer";
    "aria-current"?: "page";
    onClick: () => void;
};
type MobileAppNavigationProps = Omit<React.ComponentPropsWithoutRef<"nav">, "children"> & {
    brand?: React.ReactNode;
    groups: NavbarGroup[];
    tabs?: MobileAppNavigationTabItem[];
    maxTabs?: 3 | 4 | 5;
    activeItemId?: string;
    activeGroupId?: string;
    menuLabel?: string;
    menuTitle?: React.ReactNode;
    menuDescription?: React.ReactNode;
    actionSlot?: React.ReactNode;
    footerSlot?: React.ReactNode;
    drawerOpen?: boolean;
    defaultDrawerOpen?: boolean;
    onDrawerOpenChange?: (open: boolean) => void;
    onNavigate?: (item: NavbarItem, group?: NavbarGroup) => void;
    renderLink?: (props: MobileAppNavigationRenderLinkProps) => React.ReactNode;
};
type MobileAppNavigationBarProps = React.ComponentPropsWithoutRef<"div">;
type MobileAppNavigationTabProps = MobileAppNavigationRenderLinkProps;
type MobileAppNavigationMenuButtonProps = React.ComponentPropsWithoutRef<"button">;
type MobileAppNavigationDrawerProps = React.ComponentProps<typeof MobileSlideContent>;
declare function MobileAppNavigationBar({ className, ...props }: MobileAppNavigationBarProps): React.JSX.Element;
declare function MobileAppNavigationTab({ className, children, ...props }: MobileAppNavigationTabProps): React.JSX.Element;
declare function MobileAppNavigationMenuButton({ className, children, ...props }: MobileAppNavigationMenuButtonProps): React.JSX.Element;
declare function MobileAppNavigationDrawer({ className, children, ...props }: MobileAppNavigationDrawerProps): React.JSX.Element;
declare function MobileAppNavigation({ brand, groups, tabs, maxTabs, activeItemId, activeGroupId, menuLabel, menuTitle, menuDescription, actionSlot, footerSlot, drawerOpen, defaultDrawerOpen, onDrawerOpenChange, onNavigate, renderLink, className, "aria-label": ariaLabel, ...props }: MobileAppNavigationProps): React.JSX.Element;

export { MobileAppNavigation, MobileAppNavigationBar, type MobileAppNavigationBarProps, MobileAppNavigationDrawer, type MobileAppNavigationDrawerProps, MobileAppNavigationMenuButton, type MobileAppNavigationMenuButtonProps, type MobileAppNavigationProps, type MobileAppNavigationRenderLinkProps, MobileAppNavigationTab, type MobileAppNavigationTabItem, type MobileAppNavigationTabProps };
