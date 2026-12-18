import * as React from 'react';
import { ToasterProps } from 'sonner';

type UiToasterProps = ToasterProps & {
    "data-slot"?: string;
};
declare const Toaster: ({ theme: themeProp, className, ...props }: UiToasterProps) => React.JSX.Element;

export { Toaster, type UiToasterProps as ToasterProps };
