import * as React from 'react';
export { p as pulseTheme } from '../pulse-DJgk4g6C.js';
import { S as ScopedThemeProps } from '../scoped-theme-DAU_MARe.js';
export { U as UiThemeConfig, a as UiThemeName } from '../types-DkYZqCxU.js';

declare const PulseTheme: ({ className, ...props }: ScopedThemeProps) => React.JSX.Element;
declare const uiTheme: {
    readonly name: "pulse";
    readonly className: "pulse";
    readonly dataAttribute: {
        readonly "data-ui-theme": "pulse";
    };
};

export { PulseTheme, ScopedThemeProps as PulseThemeProps, uiTheme };
