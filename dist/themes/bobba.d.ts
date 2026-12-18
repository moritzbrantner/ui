import * as React from 'react';
export { b as bobbaTheme } from '../bobba-Bz7d9d-R.js';
import { S as ScopedThemeProps } from '../scoped-theme-DAU_MARe.js';
export { U as UiThemeConfig, a as UiThemeName } from '../types-DkYZqCxU.js';

declare const BobbaTheme: ({ className, ...props }: ScopedThemeProps) => React.JSX.Element;
declare const uiTheme: {
    readonly name: "bobba";
    readonly className: "bobba";
    readonly dataAttribute: {
        readonly "data-ui-theme": "bobba";
    };
};

export { BobbaTheme, ScopedThemeProps as BobbaThemeProps, uiTheme };
