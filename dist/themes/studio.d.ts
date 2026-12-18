import * as React from 'react';
export { s as studioTheme } from '../studio-DY3jPvbe.js';
import { S as ScopedThemeProps } from '../scoped-theme-DAU_MARe.js';
export { U as UiThemeConfig, a as UiThemeName } from '../types-DkYZqCxU.js';

declare const StudioTheme: ({ className, ...props }: ScopedThemeProps) => React.JSX.Element;
declare const uiTheme: {
    readonly name: "studio";
    readonly className: "studio";
    readonly dataAttribute: {
        readonly "data-ui-theme": "studio";
    };
};

export { StudioTheme, ScopedThemeProps as StudioThemeProps, uiTheme };
