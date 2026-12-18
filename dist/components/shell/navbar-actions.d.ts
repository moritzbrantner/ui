import * as React from 'react';
import { LanguageSwitcherProps } from '../stable/language-switcher.js';
import { ThemeModeSwitchProps } from '../stable/theme-mode-switch.js';
import { AccountMenuProps } from './account-menu.js';
import { NotificationMenuProps } from './notification-menu.js';
import '../stable/dropdown-menu.js';
import 'radix-ui';
import '../../hotkey-visibility-CGD5FKIO.js';
import '../../hotkey-shortcuts-CLZ51tj4.js';
import '../stable/button.js';
import 'class-variance-authority';
import '../stable/button-variants.js';
import 'class-variance-authority/types';

type NavbarActionsProps = React.ComponentPropsWithoutRef<"div"> & {
    accountMenu?: AccountMenuProps;
    notificationMenu?: NotificationMenuProps;
    languageSwitcher?: LanguageSwitcherProps | boolean;
    themeModeSwitch?: ThemeModeSwitchProps | boolean;
    loginAction?: React.ReactNode;
};
declare function NavbarActions({ children, accountMenu, notificationMenu, languageSwitcher, themeModeSwitch, loginAction, className, ...props }: NavbarActionsProps): React.JSX.Element;

export { NavbarActions, type NavbarActionsProps };
