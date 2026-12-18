import * as React from 'react';
import { Dialog } from 'radix-ui';

declare function Sheet({ ...props }: React.ComponentProps<typeof Dialog.Root>): React.JSX.Element;
declare function SheetTrigger({ ...props }: React.ComponentProps<typeof Dialog.Trigger>): React.JSX.Element;
declare function SheetClose({ ...props }: React.ComponentProps<typeof Dialog.Close>): React.JSX.Element;
declare function SheetContent({ className, children, side, showCloseButton, ...props }: React.ComponentProps<typeof Dialog.Content> & {
    side?: "top" | "right" | "bottom" | "left";
    showCloseButton?: boolean;
}): React.JSX.Element;
declare function SheetHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SheetFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SheetTitle({ className, ...props }: React.ComponentProps<typeof Dialog.Title>): React.JSX.Element;
declare function SheetDescription({ className, ...props }: React.ComponentProps<typeof Dialog.Description>): React.JSX.Element;

type SheetProps = React.ComponentProps<typeof Sheet>;
type SheetTriggerProps = React.ComponentProps<typeof SheetTrigger>;
type SheetCloseProps = React.ComponentProps<typeof SheetClose>;
type SheetContentProps = React.ComponentProps<typeof SheetContent>;
type SheetHeaderProps = React.ComponentProps<typeof SheetHeader>;
type SheetFooterProps = React.ComponentProps<typeof SheetFooter>;
type SheetTitleProps = React.ComponentProps<typeof SheetTitle>;
type SheetDescriptionProps = React.ComponentProps<typeof SheetDescription>;

export { Sheet, SheetClose, type SheetCloseProps, SheetContent, type SheetContentProps, SheetDescription, type SheetDescriptionProps, SheetFooter, type SheetFooterProps, SheetHeader, type SheetHeaderProps, type SheetProps, SheetTitle, type SheetTitleProps, SheetTrigger, type SheetTriggerProps };
