import { B as BuiltInUiThemeName } from './types-DkYZqCxU.js';
import * as React from 'react';
import { c as UiThemeTokens } from './manifests-D3uelQCT.js';

declare const customTheme: {
    readonly name: "custom";
    readonly className: "custom";
    readonly dataAttribute: {
        readonly "data-ui-theme": "custom";
    };
};

type UiThemeProfile = {
    name: BuiltInUiThemeName;
    label: string;
    description: string;
    surface: "neutral" | "glass" | "dense" | "creative" | "document" | "consumer" | "kinetic";
    density: "compact" | "default" | "comfortable";
    motion: "quiet" | "standard" | "expressive" | "energetic";
    bestFor: readonly string[];
};
declare const uiThemeProfiles: {
    readonly bobba: {
        readonly name: "bobba";
        readonly label: "Default package style";
        readonly description: "Neutral, rounded, and product-safe for general platform applications.";
        readonly surface: "neutral";
        readonly density: "default";
        readonly motion: "standard";
        readonly bestFor: readonly ["Shared apps", "Admin flows", "Core components"];
    };
    readonly zleek: {
        readonly name: "zleek";
        readonly label: "Glass interface style";
        readonly description: "Sharper translucent surfaces for command centers, launch tools, and polished shells.";
        readonly surface: "glass";
        readonly density: "default";
        readonly motion: "expressive";
        readonly bestFor: readonly ["Command centers", "Launch tools", "Polished shells"];
    };
    readonly atlas: {
        readonly name: "atlas";
        readonly label: "Dense dashboard style";
        readonly description: "Crisp, compact, and data-forward for maps, tables, charts, and analytics.";
        readonly surface: "dense";
        readonly density: "compact";
        readonly motion: "quiet";
        readonly bestFor: readonly ["Maps", "Tables", "Operational dashboards"];
    };
    readonly studio: {
        readonly name: "studio";
        readonly label: "Creative tooling style";
        readonly description: "Expressive color and stronger emphasis for media, generation, and editing tools.";
        readonly surface: "creative";
        readonly density: "comfortable";
        readonly motion: "expressive";
        readonly bestFor: readonly ["Media tools", "Generation tools", "Editing workflows"];
    };
    readonly paper: {
        readonly name: "paper";
        readonly label: "Document and research style";
        readonly description: "Serif-led, document-like surfaces for reading, OCR, text, and research tools.";
        readonly surface: "document";
        readonly density: "comfortable";
        readonly motion: "quiet";
        readonly bestFor: readonly ["OCR", "Translation", "Text-heavy research"];
    };
    readonly scholia: {
        readonly name: "scholia";
        readonly label: "Scholarly archive style";
        readonly description: "Serif-led, archival, and comfortable for historical sources, scholarly editions, citations, and research workbenches.";
        readonly surface: "document";
        readonly density: "comfortable";
        readonly motion: "quiet";
        readonly bestFor: readonly ["Historical sources", "Scholarly editions", "Reference workbenches"];
    };
    readonly pop: {
        readonly name: "pop";
        readonly label: "Polished Studio style";
        readonly description: "Studio's public-facing, colorful, rounded expression for creator onboarding, showcase, and sharing surfaces.";
        readonly surface: "consumer";
        readonly density: "comfortable";
        readonly motion: "expressive";
        readonly bestFor: readonly ["Creator onboarding", "Public creator surfaces", "Showcases"];
    };
    readonly pulse: {
        readonly name: "pulse";
        readonly label: "Kinetic interaction style";
        readonly description: "Choreographed movement for opening, closing, expansion, collapse, and spatial-feeling selection changes.";
        readonly surface: "kinetic";
        readonly density: "comfortable";
        readonly motion: "energetic";
        readonly bestFor: readonly ["Expand and collapse flows", "Selection-heavy controls", "Spatial interfaces"];
    };
};

declare const builtInUiThemeNames: readonly ["bobba", "zleek", "atlas", "studio", "paper", "scholia", "pop", "pulse"];
declare const uiThemeNames: readonly ["bobba", "zleek", "atlas", "studio", "paper", "scholia", "pop", "pulse", "custom"];
declare const defaultUiThemeName: "bobba";
declare const uiThemeLabels: {
    readonly bobba: "Bobba";
    readonly zleek: "Zleek";
    readonly atlas: "Atlas";
    readonly studio: "Studio";
    readonly paper: "Paper";
    readonly scholia: "Scholia";
    readonly pop: "Pop";
    readonly pulse: "Pulse";
    readonly custom: "Custom";
};
declare const themeConfig: {
    readonly zleek: {
        readonly name: "zleek";
        readonly className: "zleek";
        readonly dataAttribute: {
            readonly "data-ui-theme": "zleek";
        };
    };
    readonly bobba: {
        readonly name: "bobba";
        readonly className: "bobba";
        readonly dataAttribute: {
            readonly "data-ui-theme": "bobba";
        };
    };
    readonly atlas: {
        readonly name: "atlas";
        readonly className: "atlas";
        readonly dataAttribute: {
            readonly "data-ui-theme": "atlas";
        };
    };
    readonly studio: {
        readonly name: "studio";
        readonly className: "studio";
        readonly dataAttribute: {
            readonly "data-ui-theme": "studio";
        };
    };
    readonly paper: {
        readonly name: "paper";
        readonly className: "paper";
        readonly dataAttribute: {
            readonly "data-ui-theme": "paper";
        };
    };
    readonly scholia: {
        readonly name: "scholia";
        readonly className: "scholia";
        readonly dataAttribute: {
            readonly "data-ui-theme": "scholia";
        };
    };
    readonly pop: {
        readonly name: "pop";
        readonly className: "pop";
        readonly dataAttribute: {
            readonly "data-ui-theme": "pop";
        };
    };
    readonly pulse: {
        readonly name: "pulse";
        readonly className: "pulse";
        readonly dataAttribute: {
            readonly "data-ui-theme": "pulse";
        };
    };
    readonly custom: {
        readonly name: "custom";
        readonly className: "custom";
        readonly dataAttribute: {
            readonly "data-ui-theme": "custom";
        };
    };
};
declare function createUiTheme(tokens: UiThemeTokens): React.CSSProperties;

export { type UiThemeProfile as U, customTheme as a, builtInUiThemeNames as b, createUiTheme as c, defaultUiThemeName as d, uiThemeNames as e, uiThemeProfiles as f, themeConfig as t, uiThemeLabels as u };
