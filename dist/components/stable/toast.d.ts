import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { VariantProps } from 'class-variance-authority';
import { Toast as Toast$1 } from 'radix-ui';

declare const toastVariants: (props?: ({
    variant?: "default" | "destructive" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function ToastProvider({ ...props }: React.ComponentProps<typeof Toast$1.Provider>): React.JSX.Element;
declare function ToastViewport({ className, ...props }: React.ComponentProps<typeof Toast$1.Viewport>): React.JSX.Element;
declare function Toast({ className, variant, ...props }: React.ComponentProps<typeof Toast$1.Root> & VariantProps<typeof toastVariants>): React.JSX.Element;
declare function ToastAction({ className, ...props }: React.ComponentProps<typeof Toast$1.Action>): React.JSX.Element;
declare function ToastClose({ className, ...props }: React.ComponentProps<typeof Toast$1.Close>): React.JSX.Element;
declare function ToastTitle({ className, ...props }: React.ComponentProps<typeof Toast$1.Title>): React.JSX.Element;
declare function ToastDescription({ className, ...props }: React.ComponentProps<typeof Toast$1.Description>): React.JSX.Element;
type ToastProps = React.ComponentProps<typeof Toast>;
type ToastActionElement = React.ReactElement<typeof ToastAction>;

type ToastProviderProps = React.ComponentProps<typeof ToastProvider>;
type ToastViewportProps = React.ComponentProps<typeof ToastViewport>;
type ToastTitleProps = React.ComponentProps<typeof ToastTitle>;
type ToastDescriptionProps = React.ComponentProps<typeof ToastDescription>;
type ToastCloseProps = React.ComponentProps<typeof ToastClose>;
type ToastActionProps = React.ComponentProps<typeof ToastAction>;

export { Toast, ToastAction, type ToastActionElement, type ToastActionProps, ToastClose, type ToastCloseProps, ToastDescription, type ToastDescriptionProps, type ToastProps, ToastProvider, type ToastProviderProps, ToastTitle, type ToastTitleProps, ToastViewport, type ToastViewportProps, toastVariants };
