import * as React from 'react';
export { s as scholiaTheme } from '../scholia-CGvnZR6v.js';
import { S as ScopedThemeProps } from '../scoped-theme-DAU_MARe.js';
export { U as UiThemeConfig, a as UiThemeName } from '../types-DkYZqCxU.js';

declare const ScholiaTheme: ({ className, ...props }: ScopedThemeProps) => React.JSX.Element;
declare const uiTheme: {
    readonly name: "scholia";
    readonly className: "scholia";
    readonly dataAttribute: {
        readonly "data-ui-theme": "scholia";
    };
};

export { ScholiaTheme, ScopedThemeProps as ScholiaThemeProps, uiTheme };
