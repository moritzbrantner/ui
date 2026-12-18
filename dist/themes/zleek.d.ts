import * as React from 'react';
export { z as zleekTheme } from '../zleek-ChphMObE.js';
import { S as ScopedThemeProps } from '../scoped-theme-DAU_MARe.js';
export { U as UiThemeConfig, a as UiThemeName } from '../types-DkYZqCxU.js';

declare const ZleekTheme: ({ className, ...props }: ScopedThemeProps) => React.JSX.Element;
declare const uiTheme: {
    readonly name: "zleek";
    readonly className: "zleek";
    readonly dataAttribute: {
        readonly "data-ui-theme": "zleek";
    };
};

export { ZleekTheme, ScopedThemeProps as ZleekThemeProps, uiTheme };
