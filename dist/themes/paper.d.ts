import * as React from 'react';
export { p as paperTheme } from '../paper-DNH3vMpP.js';
import { S as ScopedThemeProps } from '../scoped-theme-DAU_MARe.js';
export { U as UiThemeConfig, a as UiThemeName } from '../types-DkYZqCxU.js';

declare const PaperTheme: ({ className, ...props }: ScopedThemeProps) => React.JSX.Element;
declare const uiTheme: {
    readonly name: "paper";
    readonly className: "paper";
    readonly dataAttribute: {
        readonly "data-ui-theme": "paper";
    };
};

export { PaperTheme, ScopedThemeProps as PaperThemeProps, uiTheme };
