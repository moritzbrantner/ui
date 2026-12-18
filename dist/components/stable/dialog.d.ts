import * as React from 'react';
import { Dialog as Dialog$1 } from 'radix-ui';

declare function Dialog({ ...props }: React.ComponentProps<typeof Dialog$1.Root>): React.JSX.Element;
declare function DialogTrigger({ ...props }: React.ComponentProps<typeof Dialog$1.Trigger>): React.JSX.Element;
declare function DialogPortal({ ...props }: React.ComponentProps<typeof Dialog$1.Portal>): React.JSX.Element;
declare function DialogClose({ ...props }: React.ComponentProps<typeof Dialog$1.Close>): React.JSX.Element;
declare function DialogOverlay({ className, ...props }: React.ComponentProps<typeof Dialog$1.Overlay>): React.JSX.Element;
declare function DialogContent({ className, children, showCloseButton, ...props }: React.ComponentProps<typeof Dialog$1.Content> & {
    showCloseButton?: boolean;
}): React.JSX.Element;
declare function DialogHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DialogFooter({ className, showCloseButton, children, ...props }: React.ComponentProps<"div"> & {
    showCloseButton?: boolean;
}): React.JSX.Element;
declare function DialogTitle({ className, ...props }: React.ComponentProps<typeof Dialog$1.Title>): React.JSX.Element;
declare function DialogDescription({ className, ...props }: React.ComponentProps<typeof Dialog$1.Description>): React.JSX.Element;

type DialogProps = React.ComponentProps<typeof Dialog>;
type DialogCloseProps = React.ComponentProps<typeof DialogClose>;
type DialogContentProps = React.ComponentProps<typeof DialogContent>;
type DialogDescriptionProps = React.ComponentProps<typeof DialogDescription>;
type DialogFooterProps = React.ComponentProps<typeof DialogFooter>;
type DialogHeaderProps = React.ComponentProps<typeof DialogHeader>;
type DialogOverlayProps = React.ComponentProps<typeof DialogOverlay>;
type DialogPortalProps = React.ComponentProps<typeof DialogPortal>;
type DialogTitleProps = React.ComponentProps<typeof DialogTitle>;
type DialogTriggerProps = React.ComponentProps<typeof DialogTrigger>;

export { Dialog, DialogClose, type DialogCloseProps, DialogContent, type DialogContentProps, DialogDescription, type DialogDescriptionProps, DialogFooter, type DialogFooterProps, DialogHeader, type DialogHeaderProps, DialogOverlay, type DialogOverlayProps, DialogPortal, type DialogPortalProps, type DialogProps, DialogTitle, type DialogTitleProps, DialogTrigger, type DialogTriggerProps };
