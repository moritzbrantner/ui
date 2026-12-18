import * as React from 'react';
import { Button } from './button.js';
import 'class-variance-authority';
import './button-variants.js';
import 'class-variance-authority/types';

type CopyButtonProps = Omit<React.ComponentProps<typeof Button>, "children" | "onClick"> & {
    value: string;
    idleLabel?: React.ReactNode;
    copiedLabel?: React.ReactNode;
    timeout?: number;
    copy?: (value: string) => Promise<void> | void;
    onCopied?: (value: string) => void;
    onCopyError?: (error: unknown) => void;
};
declare function copyText(value: string): Promise<void>;
declare function CopyButton({ value, idleLabel, copiedLabel, timeout, copy, onCopied, onCopyError, className, variant, size, ...props }: CopyButtonProps): React.JSX.Element;

export { CopyButton, type CopyButtonProps, copyText };
