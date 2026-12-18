import * as React from 'react';
export { p as popTheme } from '../pop-C_C6RKM3.js';
import { S as ScopedThemeProps } from '../scoped-theme-DAU_MARe.js';
export { U as UiThemeConfig, a as UiThemeName } from '../types-DkYZqCxU.js';

declare const PopTheme: ({ className, ...props }: ScopedThemeProps) => React.JSX.Element;
declare const uiTheme: {
    readonly name: "pop";
    readonly className: "pop";
    readonly dataAttribute: {
        readonly "data-ui-theme": "pop";
    };
};

export { PopTheme, ScopedThemeProps as PopThemeProps, uiTheme };
