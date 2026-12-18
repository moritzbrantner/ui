import * as React from 'react';
export { a as atlasTheme } from '../atlas-CV05NSmv.js';
import { S as ScopedThemeProps } from '../scoped-theme-DAU_MARe.js';
export { U as UiThemeConfig, a as UiThemeName } from '../types-DkYZqCxU.js';

declare const AtlasTheme: ({ className, ...props }: ScopedThemeProps) => React.JSX.Element;
declare const uiTheme: {
    readonly name: "atlas";
    readonly className: "atlas";
    readonly dataAttribute: {
        readonly "data-ui-theme": "atlas";
    };
};

export { AtlasTheme, ScopedThemeProps as AtlasThemeProps, uiTheme };
