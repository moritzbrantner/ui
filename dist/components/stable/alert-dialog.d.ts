import * as React from 'react';
import { AlertDialog as AlertDialog$1 } from 'radix-ui';
import { Button } from './button.js';
import 'class-variance-authority';
import './button-variants.js';
import 'class-variance-authority/types';

declare function AlertDialog({ ...props }: React.ComponentProps<typeof AlertDialog$1.Root>): React.JSX.Element;
declare function AlertDialogTrigger({ ...props }: React.ComponentProps<typeof AlertDialog$1.Trigger>): React.JSX.Element;
declare function AlertDialogPortal({ ...props }: React.ComponentProps<typeof AlertDialog$1.Portal>): React.JSX.Element;
declare function AlertDialogOverlay({ className, ...props }: React.ComponentProps<typeof AlertDialog$1.Overlay>): React.JSX.Element;
declare function AlertDialogContent({ className, size, ...props }: React.ComponentProps<typeof AlertDialog$1.Content> & {
    size?: "default" | "sm";
}): React.JSX.Element;
declare function AlertDialogHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AlertDialogMedia({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof AlertDialog$1.Title>): React.JSX.Element;
declare function AlertDialogDescription({ className, ...props }: React.ComponentProps<typeof AlertDialog$1.Description>): React.JSX.Element;
declare function AlertDialogAction({ className, variant, size, ...props }: React.ComponentProps<typeof AlertDialog$1.Action> & Pick<React.ComponentProps<typeof Button>, "variant" | "size">): React.JSX.Element;
declare function AlertDialogCancel({ className, variant, size, ...props }: React.ComponentProps<typeof AlertDialog$1.Cancel> & Pick<React.ComponentProps<typeof Button>, "variant" | "size">): React.JSX.Element;

type AlertDialogProps = React.ComponentProps<typeof AlertDialog>;
type AlertDialogActionProps = React.ComponentProps<typeof AlertDialogAction>;
type AlertDialogCancelProps = React.ComponentProps<typeof AlertDialogCancel>;
type AlertDialogContentProps = React.ComponentProps<typeof AlertDialogContent>;
type AlertDialogDescriptionProps = React.ComponentProps<typeof AlertDialogDescription>;
type AlertDialogFooterProps = React.ComponentProps<typeof AlertDialogFooter>;
type AlertDialogHeaderProps = React.ComponentProps<typeof AlertDialogHeader>;
type AlertDialogMediaProps = React.ComponentProps<typeof AlertDialogMedia>;
type AlertDialogOverlayProps = React.ComponentProps<typeof AlertDialogOverlay>;
type AlertDialogPortalProps = React.ComponentProps<typeof AlertDialogPortal>;
type AlertDialogTitleProps = React.ComponentProps<typeof AlertDialogTitle>;
type AlertDialogTriggerProps = React.ComponentProps<typeof AlertDialogTrigger>;

export { AlertDialog, AlertDialogAction, type AlertDialogActionProps, AlertDialogCancel, type AlertDialogCancelProps, AlertDialogContent, type AlertDialogContentProps, AlertDialogDescription, type AlertDialogDescriptionProps, AlertDialogFooter, type AlertDialogFooterProps, AlertDialogHeader, type AlertDialogHeaderProps, AlertDialogMedia, type AlertDialogMediaProps, AlertDialogOverlay, type AlertDialogOverlayProps, AlertDialogPortal, type AlertDialogPortalProps, type AlertDialogProps, AlertDialogTitle, type AlertDialogTitleProps, AlertDialogTrigger, type AlertDialogTriggerProps };
