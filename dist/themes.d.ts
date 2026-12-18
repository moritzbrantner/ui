import * as React from 'react';
export { U as UiThemeProfile, b as builtInUiThemeNames, c as createUiTheme, a as customTheme, d as defaultUiThemeName, t as themeConfig, u as uiThemeLabels, e as uiThemeNames, f as uiThemeProfiles } from './index-CjEWBQ-v.js';
import { a as UiThemeName } from './types-DkYZqCxU.js';
export { B as BuiltInUiThemeName, U as UiThemeConfig } from './types-DkYZqCxU.js';
export { U as UiThemeManifest, a as UiThemeRegistryItem, b as UiThemeRegistryItemRole, c as UiThemeTokens, d as UiTokenName, e as atlasThemeManifest, f as bobbaThemeManifest, p as paperThemeManifest, g as popThemeManifest, h as pulseThemeManifest, s as scholiaThemeManifest, i as studioThemeManifest, u as uiThemeManifests, j as uiTokenNames, z as zleekThemeManifest } from './manifests-D3uelQCT.js';
export { a as atlasTheme } from './atlas-CV05NSmv.js';
export { b as bobbaTheme } from './bobba-Bz7d9d-R.js';
export { p as paperTheme } from './paper-DNH3vMpP.js';
export { p as popTheme } from './pop-C_C6RKM3.js';
export { p as pulseTheme } from './pulse-DJgk4g6C.js';
export { s as scholiaTheme } from './scholia-CGvnZR6v.js';
export { s as studioTheme } from './studio-DY3jPvbe.js';
export { z as zleekTheme } from './zleek-ChphMObE.js';

type UiThemeProps = React.ComponentProps<"div"> & {
    /**
     * Selects package theme metadata for this wrapper. Use theme-scopes.css when
     * multiple built-in themes need to coexist in the same document.
     */
    theme: UiThemeName;
};
declare function UiTheme({ theme, className, ...props }: UiThemeProps): React.JSX.Element;
declare function ZleekTheme(props: Omit<UiThemeProps, "theme">): React.JSX.Element;
declare function BobbaTheme(props: Omit<UiThemeProps, "theme">): React.JSX.Element;
declare function AtlasTheme(props: Omit<UiThemeProps, "theme">): React.JSX.Element;
declare function StudioTheme(props: Omit<UiThemeProps, "theme">): React.JSX.Element;
declare function PaperTheme(props: Omit<UiThemeProps, "theme">): React.JSX.Element;
declare function ScholiaTheme(props: Omit<UiThemeProps, "theme">): React.JSX.Element;
declare function PopTheme(props: Omit<UiThemeProps, "theme">): React.JSX.Element;
declare function PulseTheme(props: Omit<UiThemeProps, "theme">): React.JSX.Element;

export { AtlasTheme, BobbaTheme, PaperTheme, PopTheme, PulseTheme, ScholiaTheme, StudioTheme, UiTheme, UiThemeName, type UiThemeProps, ZleekTheme };
