import * as React from 'react';
import { AlertDialog, AlertDialogContent } from '../stable/alert-dialog.js';
import { ButtonProps } from '../stable/button.js';
import 'radix-ui';
import 'class-variance-authority';
import '../stable/button-variants.js';
import 'class-variance-authority/types';

type ConfirmActionProps = Omit<React.ComponentProps<typeof AlertDialog>, "children"> & {
    trigger: React.ReactElement;
    title: React.ReactNode;
    description?: React.ReactNode;
    confirmLabel?: React.ReactNode;
    cancelLabel?: React.ReactNode;
    confirmVariant?: ButtonProps["variant"];
    pending?: boolean;
    closeOnConfirm?: boolean;
    icon?: React.ReactNode;
    onConfirm?: () => void | Promise<void>;
    contentProps?: Omit<React.ComponentProps<typeof AlertDialogContent>, "children">;
};
declare function ConfirmAction({ trigger, title, description, confirmLabel, cancelLabel, confirmVariant, pending, closeOnConfirm, icon, onConfirm, contentProps, open, defaultOpen, onOpenChange, ...props }: ConfirmActionProps): React.JSX.Element;

export { ConfirmAction, type ConfirmActionProps };
