import * as React from 'react';
import { Drawer as Drawer$1 } from 'vaul';

declare function Drawer({ ...props }: React.ComponentProps<typeof Drawer$1.Root>): React.JSX.Element;
declare function DrawerTrigger({ ...props }: React.ComponentProps<typeof Drawer$1.Trigger>): React.JSX.Element;
declare function DrawerPortal({ ...props }: React.ComponentProps<typeof Drawer$1.Portal>): React.JSX.Element;
declare function DrawerClose({ ...props }: React.ComponentProps<typeof Drawer$1.Close>): React.JSX.Element;
declare function DrawerOverlay({ className, ...props }: React.ComponentProps<typeof Drawer$1.Overlay>): React.JSX.Element;
declare function DrawerContent({ className, children, ...props }: React.ComponentProps<typeof Drawer$1.Content>): React.JSX.Element;
declare function DrawerHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DrawerFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DrawerTitle({ className, ...props }: React.ComponentProps<typeof Drawer$1.Title>): React.JSX.Element;
declare function DrawerDescription({ className, ...props }: React.ComponentProps<typeof Drawer$1.Description>): React.JSX.Element;

type DrawerProps = React.ComponentProps<typeof Drawer>;
type DrawerPortalProps = React.ComponentProps<typeof DrawerPortal>;
type DrawerOverlayProps = React.ComponentProps<typeof DrawerOverlay>;
type DrawerTriggerProps = React.ComponentProps<typeof DrawerTrigger>;
type DrawerCloseProps = React.ComponentProps<typeof DrawerClose>;
type DrawerContentProps = React.ComponentProps<typeof DrawerContent>;
type DrawerHeaderProps = React.ComponentProps<typeof DrawerHeader>;
type DrawerFooterProps = React.ComponentProps<typeof DrawerFooter>;
type DrawerTitleProps = React.ComponentProps<typeof DrawerTitle>;
type DrawerDescriptionProps = React.ComponentProps<typeof DrawerDescription>;

export { Drawer, DrawerClose, type DrawerCloseProps, DrawerContent, type DrawerContentProps, DrawerDescription, type DrawerDescriptionProps, DrawerFooter, type DrawerFooterProps, DrawerHeader, type DrawerHeaderProps, DrawerOverlay, type DrawerOverlayProps, DrawerPortal, type DrawerPortalProps, type DrawerProps, DrawerTitle, type DrawerTitleProps, DrawerTrigger, type DrawerTriggerProps };
