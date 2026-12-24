import { B as BuiltInUiThemeName } from './types-DkYZqCxU.js';

declare const uiTokenNames: readonly ["--font-sans-app", "--font-body-app", "--font-control-app", "--font-heading-app", "--font-mono-app", "--ui-text-display-size", "--ui-text-display-leading", "--ui-text-display-weight", "--ui-text-display-tracking", "--ui-text-heading-1-size", "--ui-text-heading-1-leading", "--ui-text-heading-1-weight", "--ui-text-heading-1-tracking", "--ui-text-heading-2-size", "--ui-text-heading-2-leading", "--ui-text-heading-2-weight", "--ui-text-heading-2-tracking", "--ui-text-heading-3-size", "--ui-text-heading-3-leading", "--ui-text-heading-3-weight", "--ui-text-heading-3-tracking", "--ui-text-title-size", "--ui-text-title-leading", "--ui-text-title-weight", "--ui-text-title-tracking", "--ui-text-body-size", "--ui-text-body-leading", "--ui-text-body-weight", "--ui-text-body-tracking", "--ui-text-body-small-size", "--ui-text-body-small-leading", "--ui-text-body-small-weight", "--ui-text-body-small-tracking", "--ui-text-control-size", "--ui-text-control-leading", "--ui-text-control-weight", "--ui-text-control-tracking", "--ui-text-caption-size", "--ui-text-caption-leading", "--ui-text-caption-weight", "--ui-text-caption-tracking", "--ui-text-mono-size", "--ui-text-mono-leading", "--ui-text-mono-weight", "--ui-text-mono-tracking", "--ui-text-measure", "--ui-space-0", "--ui-space-1", "--ui-space-2", "--ui-space-3", "--ui-space-4", "--ui-space-5", "--ui-space-6", "--ui-space-7", "--ui-space-8", "--ui-space-9", "--ui-space-10", "--ui-space-11", "--ui-space-12", "--ui-space-14", "--ui-space-16", "--radius", "--glass-blur", "--glass-reduced-blur", "--glass-shadow", "--glass-interactive-shadow", "--glass-raised-shadow", "--glass-inset-shadow", "--glass-inset-highlight", "--glass-surface-tint", "--glass-inset-surface", "--glass-reduced-card", "--glass-reduced-popover", "--glass-reduced-border", "--glass-reduced-input", "--glass-saturation", "--glass-surface-gradient", "--glass-overlay-gradient", "--glass-shine-gradient", "--glass-shine-width", "--glass-shine-from", "--glass-shine-to", "--glass-shine-duration", "--background", "--foreground", "--card", "--card-foreground", "--popover", "--popover-foreground", "--primary", "--primary-foreground", "--secondary", "--secondary-foreground", "--muted", "--muted-foreground", "--accent", "--accent-foreground", "--destructive", "--success", "--success-foreground", "--warning", "--warning-foreground", "--info", "--info-foreground", "--border", "--input", "--ring", "--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5", "--chart-6", "--chart-7", "--chart-8", "--chart-9", "--chart-10", "--data-positive", "--data-negative", "--data-neutral", "--trend-up", "--trend-down", "--trend-flat", "--severity-low", "--severity-medium", "--severity-high", "--severity-critical", "--map-layer-base", "--map-layer-accent", "--map-layer-warning", "--map-layer-critical", "--editor-selection", "--editor-canvas", "--editor-canvas-grid", "--editor-timeline", "--editor-playhead", "--editor-layer", "--document-annotation", "--document-highlight", "--document-citation", "--document-margin-note", "--document-selection", "--document-ruled-background", "--document-grid-background", "--document-quote", "--document-callout", "--ui-badge-neutral", "--ui-badge-info", "--ui-badge-success", "--ui-badge-warning", "--ui-badge-danger", "--ui-onboarding", "--ui-progress-track", "--ui-progress-fill", "--ui-celebratory-accent", "--live-active", "--live-streaming", "--live-stale", "--live-alert", "--live-healthy", "--live-syncing", "--sidebar", "--sidebar-foreground", "--sidebar-primary", "--sidebar-primary-foreground", "--sidebar-accent", "--sidebar-accent-foreground", "--sidebar-border", "--sidebar-ring", "--ui-radius-control", "--ui-radius-surface", "--ui-radius-overlay", "--ui-radius-pill", "--ui-control-height-xs", "--ui-control-height-sm", "--ui-control-height-md", "--ui-control-height-lg", "--ui-control-padding-x-sm", "--ui-control-padding-x-md", "--ui-control-gap", "--ui-table-row-height", "--ui-table-cell-padding-x", "--ui-filter-control-height", "--ui-sidebar-compact-width", "--ui-surface-padding-sm", "--ui-surface-padding-md", "--ui-surface-gap", "--ui-focus-ring-width", "--ui-motion-hover-y", "--ui-motion-hover-scale", "--ui-motion-press-scale", "--ui-motion-duration-fast", "--ui-motion-duration-base", "--ui-motion-duration-slow", "--ui-motion-ease-standard", "--ui-motion-ease-emphasized", "--ui-motion-enter-y", "--ui-motion-overlay-scale", "--ui-shadow-surface", "--ui-shadow-interactive", "--ui-button-height-xs", "--ui-button-height-sm", "--ui-button-height-md", "--ui-button-height-lg", "--ui-button-padding-x-xs", "--ui-button-padding-x-sm", "--ui-button-padding-x-md", "--ui-button-padding-x-lg", "--ui-button-radius", "--ui-input-height", "--ui-input-padding-x", "--ui-input-radius", "--ui-card-padding", "--ui-card-gap", "--ui-card-radius", "--ui-overlay-padding", "--ui-overlay-gap", "--ui-overlay-radius", "--ui-menu-padding", "--ui-menu-item-padding-x", "--ui-menu-item-padding-y", "--ui-menu-item-radius", "--ui-toolbar-padding-x", "--ui-toolbar-padding-y", "--ui-toolbar-gap", "--ui-toolbar-min-height", "--ui-tabs-list-padding", "--ui-tabs-trigger-padding-x", "--ui-tabs-radius", "--ui-theme-mode-switch-width", "--ui-theme-mode-switch-height", "--ui-theme-mode-switch-padding", "--ui-theme-mode-switch-thumb-size", "--ui-theme-mode-switch-thumb-translate", "--ui-theme-mode-switch-radius", "--ui-theme-mode-switch-thumb-radius"];
type UiTokenName = (typeof uiTokenNames)[number];
type UiThemeTokens = Partial<Record<UiTokenName, string>>;

type UiThemeRegistryItemRole = "theme" | "component" | "block";
type UiThemeRegistryItem = {
    name: string;
    role: UiThemeRegistryItemRole;
    description: string;
    install: string;
};
type UiThemeManifest<Name extends BuiltInUiThemeName = BuiltInUiThemeName> = {
    name: Name;
    intent: string;
    packageStylesheet: string;
    tokenNames: readonly UiTokenName[];
    registry: {
        theme: UiThemeRegistryItem;
        components: readonly UiThemeRegistryItem[];
        blocks: readonly UiThemeRegistryItem[];
    };
    motion?: {
        profile: "pop" | "pulse";
        packageImport: "@moritzbrantner/ui/components/patterns/theme-motion";
        registryItem: "moritzbrantner/ui/theme-motion";
    };
};
declare const zleekThemeManifest: {
    readonly name: "zleek";
    readonly intent: "Glass command-center interfaces with translucent depth, polished shells, compact status, and fast context switching.";
    readonly packageStylesheet: "@moritzbrantner/ui/zleek/styles.css";
    readonly tokenNames: readonly ["--glass-blur", "--glass-reduced-blur", "--glass-shadow", "--glass-interactive-shadow", "--glass-raised-shadow", "--glass-surface-tint", "--glass-surface-gradient", "--glass-overlay-gradient", "--live-active", "--live-healthy", "--live-alert"];
    readonly registry: {
        readonly theme: {
            readonly name: "zleek-theme";
            readonly role: "theme";
            readonly description: "Complete Zleek glass shell foundation and light/dark token contract.";
            readonly install: "moritzbrantner/ui/zleek-theme";
        };
        readonly components: readonly [{
            readonly name: "zleek-shells";
            readonly role: "component";
            readonly description: "Glass docks, command decks, status capsules, launch cards, switchers, and HUD panels.";
            readonly install: "moritzbrantner/ui/zleek-shells";
        }];
        readonly blocks: readonly [];
    };
};
declare const bobbaThemeManifest: {
    readonly name: "bobba";
    readonly intent: "Neutral product-safe foundations for shared applications, admin flows, and reusable product patterns.";
    readonly packageStylesheet: "@moritzbrantner/ui/bobba/styles.css";
    readonly tokenNames: readonly ["--ui-radius-control", "--ui-radius-surface", "--ui-control-height-md", "--ui-surface-padding-md", "--ui-surface-gap"];
    readonly registry: {
        readonly theme: {
            readonly name: "bobba-theme";
            readonly role: "theme";
            readonly description: "Complete Bobba default product foundation and light/dark token contract.";
            readonly install: "moritzbrantner/ui/bobba-theme";
        };
        readonly components: readonly [];
        readonly blocks: readonly [];
    };
};
declare const atlasThemeManifest: {
    readonly name: "atlas";
    readonly intent: "Dense operational interfaces that prioritize scan speed, comparative metrics, map state, and table-driven decisions.";
    readonly packageStylesheet: "@moritzbrantner/ui/atlas/styles.css";
    readonly tokenNames: readonly ["--data-positive", "--data-negative", "--data-neutral", "--trend-up", "--trend-down", "--trend-flat", "--severity-low", "--severity-medium", "--severity-high", "--severity-critical", "--map-layer-base", "--map-layer-accent", "--map-layer-warning", "--map-layer-critical", "--ui-table-row-height", "--ui-table-cell-padding-x"];
    readonly registry: {
        readonly theme: {
            readonly name: "atlas-theme";
            readonly role: "theme";
            readonly description: "Complete Atlas dense dashboard foundation and operational data tokens.";
            readonly install: "moritzbrantner/ui/atlas-theme";
        };
        readonly components: readonly [{
            readonly name: "atlas-operations";
            readonly role: "component";
            readonly description: "KPI strips, delta cells, map legends, operational tables, alert rails, and sparklines.";
            readonly install: "moritzbrantner/ui/atlas-operations";
        }];
        readonly blocks: readonly [];
    };
};
declare const studioThemeManifest: {
    readonly name: "studio";
    readonly intent: "Creative editing interfaces that make time, layers, tools, media state, and property inspection directly manipulable.";
    readonly packageStylesheet: "@moritzbrantner/ui/studio/styles.css";
    readonly tokenNames: readonly ["--editor-selection", "--editor-canvas", "--editor-canvas-grid", "--editor-timeline", "--editor-playhead", "--editor-layer"];
    readonly registry: {
        readonly theme: {
            readonly name: "studio-theme";
            readonly role: "theme";
            readonly description: "Complete Studio creative-tooling foundation and editor token contract.";
            readonly install: "moritzbrantner/ui/studio-theme";
        };
        readonly components: readonly [{
            readonly name: "studio-tools";
            readonly role: "component";
            readonly description: "Media transport, timeline, playhead, scrubber, layers, inspector, tool shelf, and before/after tools.";
            readonly install: "moritzbrantner/ui/studio-tools";
        }];
        readonly blocks: readonly [];
    };
};
declare const paperThemeManifest: {
    readonly name: "paper";
    readonly intent: "Quiet document interfaces for reading, OCR correction, translation, page navigation, outline work, and annotation.";
    readonly packageStylesheet: "@moritzbrantner/ui/paper/styles.css";
    readonly tokenNames: readonly ["--font-body-app", "--font-heading-app", "--document-annotation", "--document-highlight", "--document-selection", "--document-ruled-background", "--document-grid-background", "--document-quote", "--document-callout"];
    readonly registry: {
        readonly theme: {
            readonly name: "paper-theme";
            readonly role: "theme";
            readonly description: "Complete Paper document and research foundation with light/dark document tokens.";
            readonly install: "moritzbrantner/ui/paper-theme";
        };
        readonly components: readonly [{
            readonly name: "paper-documents";
            readonly role: "component";
            readonly description: "Document pages, page rails, OCR diffing, translation pairs, outlines, and annotation threads.";
            readonly install: "moritzbrantner/ui/paper-documents";
        }];
        readonly blocks: readonly [];
    };
};
declare const scholiaThemeManifest: {
    readonly name: "scholia";
    readonly intent: "Source-first scholarly interfaces that keep primary text, translation, apparatus, citation, and interpretation visibly distinct.";
    readonly packageStylesheet: "@moritzbrantner/ui/scholia/styles.css";
    readonly tokenNames: readonly ["--font-body-app", "--font-heading-app", "--document-annotation", "--document-highlight", "--document-citation", "--document-margin-note", "--document-selection", "--document-ruled-background", "--document-grid-background", "--document-quote", "--document-callout"];
    readonly registry: {
        readonly theme: {
            readonly name: "scholia-theme";
            readonly role: "theme";
            readonly description: "Complete Scholia Tailwind foundation and light/dark token contract.";
            readonly install: "moritzbrantner/ui/scholia-theme";
        };
        readonly components: readonly [{
            readonly name: "source-passage";
            readonly role: "component";
            readonly description: "Parallel source and translation presentation with locator and highlight slots.";
            readonly install: "moritzbrantner/ui/source-passage";
        }, {
            readonly name: "apparatus-list";
            readonly role: "component";
            readonly description: "Compact critical-apparatus readings with witness, locator, and note semantics.";
            readonly install: "moritzbrantner/ui/apparatus-list";
        }, {
            readonly name: "scholarly-note";
            readonly role: "component";
            readonly description: "Annotation, commentary, translation, and textual-variant note surface.";
            readonly install: "moritzbrantner/ui/scholarly-note";
        }, {
            readonly name: "scholia-research";
            readonly role: "component";
            readonly description: "Marginalia, citation trails, interpretation comparison, passage navigation, witnesses, and lemma anchors.";
            readonly install: "moritzbrantner/ui/scholia-research";
        }];
        readonly blocks: readonly [{
            readonly name: "scholia-source-workbench";
            readonly role: "block";
            readonly description: "Source-first workbench composition for text, translation, apparatus, and notes.";
            readonly install: "moritzbrantner/ui/scholia-source-workbench";
        }];
    };
};
declare const popThemeManifest: {
    readonly name: "pop";
    readonly intent: "Playful creator-facing interfaces with spring feedback, rounded surfaces, and intentional celebration moments.";
    readonly packageStylesheet: "@moritzbrantner/ui/pop/styles.css";
    readonly tokenNames: readonly ["--ui-motion-hover-y", "--ui-motion-hover-scale", "--ui-motion-press-scale", "--ui-motion-duration-fast", "--ui-motion-duration-base", "--ui-motion-duration-slow", "--ui-motion-ease-standard", "--ui-motion-ease-emphasized", "--ui-motion-enter-y", "--ui-motion-overlay-scale"];
    readonly registry: {
        readonly theme: {
            readonly name: "pop-theme";
            readonly role: "theme";
            readonly description: "Complete Pop Tailwind foundation and expressive motion token contract.";
            readonly install: "moritzbrantner/ui/pop-theme";
        };
        readonly components: readonly [{
            readonly name: "theme-motion";
            readonly role: "component";
            readonly description: "Motion-enhanced Button, Tabs, and Toast patterns configured for Pop.";
            readonly install: "moritzbrantner/ui/theme-motion";
        }, {
            readonly name: "pop-rewards";
            readonly role: "component";
            readonly description: "Event-driven reward bursts, success feedback, counters, progress, and collection entry motion for Pop.";
            readonly install: "moritzbrantner/ui/pop-rewards";
        }, {
            readonly name: "pop-rewards-extended";
            readonly role: "component";
            readonly description: "Achievements, streaks, completion rings, reward checklists, share success, and reaction bursts.";
            readonly install: "moritzbrantner/ui/pop-rewards-extended";
        }];
        readonly blocks: readonly [];
    };
    readonly motion: {
        readonly profile: "pop";
        readonly packageImport: "@moritzbrantner/ui/components/patterns/theme-motion";
        readonly registryItem: "moritzbrantner/ui/theme-motion";
    };
};
declare const pulseThemeManifest: {
    readonly name: "pulse";
    readonly intent: "Kinetic interaction surfaces with faster spatial feedback for selection, expansion, and live state changes.";
    readonly packageStylesheet: "@moritzbrantner/ui/pulse/styles.css";
    readonly tokenNames: readonly ["--ui-motion-hover-y", "--ui-motion-hover-scale", "--ui-motion-press-scale", "--ui-motion-duration-fast", "--ui-motion-duration-base", "--ui-motion-duration-slow", "--ui-motion-ease-standard", "--ui-motion-ease-emphasized", "--ui-motion-enter-y", "--ui-motion-overlay-scale"];
    readonly registry: {
        readonly theme: {
            readonly name: "pulse-theme";
            readonly role: "theme";
            readonly description: "Complete Pulse Tailwind foundation and kinetic motion token contract.";
            readonly install: "moritzbrantner/ui/pulse-theme";
        };
        readonly components: readonly [{
            readonly name: "theme-motion";
            readonly role: "component";
            readonly description: "Motion-enhanced Button, Tabs, and Toast patterns configured for Pulse.";
            readonly install: "moritzbrantner/ui/theme-motion";
        }, {
            readonly name: "pulse-spatial";
            readonly role: "component";
            readonly description: "Morphing dialogs, kinetic lists, spatial selection, expanding cards, breadcrumbs, and panel stacks.";
            readonly install: "moritzbrantner/ui/pulse-spatial";
        }];
        readonly blocks: readonly [];
    };
    readonly motion: {
        readonly profile: "pulse";
        readonly packageImport: "@moritzbrantner/ui/components/patterns/theme-motion";
        readonly registryItem: "moritzbrantner/ui/theme-motion";
    };
};
declare const uiThemeManifests: {
    readonly bobba: {
        readonly name: "bobba";
        readonly intent: "Neutral product-safe foundations for shared applications, admin flows, and reusable product patterns.";
        readonly packageStylesheet: "@moritzbrantner/ui/bobba/styles.css";
        readonly tokenNames: readonly ["--ui-radius-control", "--ui-radius-surface", "--ui-control-height-md", "--ui-surface-padding-md", "--ui-surface-gap"];
        readonly registry: {
            readonly theme: {
                readonly name: "bobba-theme";
                readonly role: "theme";
                readonly description: "Complete Bobba default product foundation and light/dark token contract.";
                readonly install: "moritzbrantner/ui/bobba-theme";
            };
            readonly components: readonly [];
            readonly blocks: readonly [];
        };
    };
    readonly zleek: {
        readonly name: "zleek";
        readonly intent: "Glass command-center interfaces with translucent depth, polished shells, compact status, and fast context switching.";
        readonly packageStylesheet: "@moritzbrantner/ui/zleek/styles.css";
        readonly tokenNames: readonly ["--glass-blur", "--glass-reduced-blur", "--glass-shadow", "--glass-interactive-shadow", "--glass-raised-shadow", "--glass-surface-tint", "--glass-surface-gradient", "--glass-overlay-gradient", "--live-active", "--live-healthy", "--live-alert"];
        readonly registry: {
            readonly theme: {
                readonly name: "zleek-theme";
                readonly role: "theme";
                readonly description: "Complete Zleek glass shell foundation and light/dark token contract.";
                readonly install: "moritzbrantner/ui/zleek-theme";
            };
            readonly components: readonly [{
                readonly name: "zleek-shells";
                readonly role: "component";
                readonly description: "Glass docks, command decks, status capsules, launch cards, switchers, and HUD panels.";
                readonly install: "moritzbrantner/ui/zleek-shells";
            }];
            readonly blocks: readonly [];
        };
    };
    readonly atlas: {
        readonly name: "atlas";
        readonly intent: "Dense operational interfaces that prioritize scan speed, comparative metrics, map state, and table-driven decisions.";
        readonly packageStylesheet: "@moritzbrantner/ui/atlas/styles.css";
        readonly tokenNames: readonly ["--data-positive", "--data-negative", "--data-neutral", "--trend-up", "--trend-down", "--trend-flat", "--severity-low", "--severity-medium", "--severity-high", "--severity-critical", "--map-layer-base", "--map-layer-accent", "--map-layer-warning", "--map-layer-critical", "--ui-table-row-height", "--ui-table-cell-padding-x"];
        readonly registry: {
            readonly theme: {
                readonly name: "atlas-theme";
                readonly role: "theme";
                readonly description: "Complete Atlas dense dashboard foundation and operational data tokens.";
                readonly install: "moritzbrantner/ui/atlas-theme";
            };
            readonly components: readonly [{
                readonly name: "atlas-operations";
                readonly role: "component";
                readonly description: "KPI strips, delta cells, map legends, operational tables, alert rails, and sparklines.";
                readonly install: "moritzbrantner/ui/atlas-operations";
            }];
            readonly blocks: readonly [];
        };
    };
    readonly studio: {
        readonly name: "studio";
        readonly intent: "Creative editing interfaces that make time, layers, tools, media state, and property inspection directly manipulable.";
        readonly packageStylesheet: "@moritzbrantner/ui/studio/styles.css";
        readonly tokenNames: readonly ["--editor-selection", "--editor-canvas", "--editor-canvas-grid", "--editor-timeline", "--editor-playhead", "--editor-layer"];
        readonly registry: {
            readonly theme: {
                readonly name: "studio-theme";
                readonly role: "theme";
                readonly description: "Complete Studio creative-tooling foundation and editor token contract.";
                readonly install: "moritzbrantner/ui/studio-theme";
            };
            readonly components: readonly [{
                readonly name: "studio-tools";
                readonly role: "component";
                readonly description: "Media transport, timeline, playhead, scrubber, layers, inspector, tool shelf, and before/after tools.";
                readonly install: "moritzbrantner/ui/studio-tools";
            }];
            readonly blocks: readonly [];
        };
    };
    readonly paper: {
        readonly name: "paper";
        readonly intent: "Quiet document interfaces for reading, OCR correction, translation, page navigation, outline work, and annotation.";
        readonly packageStylesheet: "@moritzbrantner/ui/paper/styles.css";
        readonly tokenNames: readonly ["--font-body-app", "--font-heading-app", "--document-annotation", "--document-highlight", "--document-selection", "--document-ruled-background", "--document-grid-background", "--document-quote", "--document-callout"];
        readonly registry: {
            readonly theme: {
                readonly name: "paper-theme";
                readonly role: "theme";
                readonly description: "Complete Paper document and research foundation with light/dark document tokens.";
                readonly install: "moritzbrantner/ui/paper-theme";
            };
            readonly components: readonly [{
                readonly name: "paper-documents";
                readonly role: "component";
                readonly description: "Document pages, page rails, OCR diffing, translation pairs, outlines, and annotation threads.";
                readonly install: "moritzbrantner/ui/paper-documents";
            }];
            readonly blocks: readonly [];
        };
    };
    readonly scholia: {
        readonly name: "scholia";
        readonly intent: "Source-first scholarly interfaces that keep primary text, translation, apparatus, citation, and interpretation visibly distinct.";
        readonly packageStylesheet: "@moritzbrantner/ui/scholia/styles.css";
        readonly tokenNames: readonly ["--font-body-app", "--font-heading-app", "--document-annotation", "--document-highlight", "--document-citation", "--document-margin-note", "--document-selection", "--document-ruled-background", "--document-grid-background", "--document-quote", "--document-callout"];
        readonly registry: {
            readonly theme: {
                readonly name: "scholia-theme";
                readonly role: "theme";
                readonly description: "Complete Scholia Tailwind foundation and light/dark token contract.";
                readonly install: "moritzbrantner/ui/scholia-theme";
            };
            readonly components: readonly [{
                readonly name: "source-passage";
                readonly role: "component";
                readonly description: "Parallel source and translation presentation with locator and highlight slots.";
                readonly install: "moritzbrantner/ui/source-passage";
            }, {
                readonly name: "apparatus-list";
                readonly role: "component";
                readonly description: "Compact critical-apparatus readings with witness, locator, and note semantics.";
                readonly install: "moritzbrantner/ui/apparatus-list";
            }, {
                readonly name: "scholarly-note";
                readonly role: "component";
                readonly description: "Annotation, commentary, translation, and textual-variant note surface.";
                readonly install: "moritzbrantner/ui/scholarly-note";
            }, {
                readonly name: "scholia-research";
                readonly role: "component";
                readonly description: "Marginalia, citation trails, interpretation comparison, passage navigation, witnesses, and lemma anchors.";
                readonly install: "moritzbrantner/ui/scholia-research";
            }];
            readonly blocks: readonly [{
                readonly name: "scholia-source-workbench";
                readonly role: "block";
                readonly description: "Source-first workbench composition for text, translation, apparatus, and notes.";
                readonly install: "moritzbrantner/ui/scholia-source-workbench";
            }];
        };
    };
    readonly pop: {
        readonly name: "pop";
        readonly intent: "Playful creator-facing interfaces with spring feedback, rounded surfaces, and intentional celebration moments.";
        readonly packageStylesheet: "@moritzbrantner/ui/pop/styles.css";
        readonly tokenNames: readonly ["--ui-motion-hover-y", "--ui-motion-hover-scale", "--ui-motion-press-scale", "--ui-motion-duration-fast", "--ui-motion-duration-base", "--ui-motion-duration-slow", "--ui-motion-ease-standard", "--ui-motion-ease-emphasized", "--ui-motion-enter-y", "--ui-motion-overlay-scale"];
        readonly registry: {
            readonly theme: {
                readonly name: "pop-theme";
                readonly role: "theme";
                readonly description: "Complete Pop Tailwind foundation and expressive motion token contract.";
                readonly install: "moritzbrantner/ui/pop-theme";
            };
            readonly components: readonly [{
                readonly name: "theme-motion";
                readonly role: "component";
                readonly description: "Motion-enhanced Button, Tabs, and Toast patterns configured for Pop.";
                readonly install: "moritzbrantner/ui/theme-motion";
            }, {
                readonly name: "pop-rewards";
                readonly role: "component";
                readonly description: "Event-driven reward bursts, success feedback, counters, progress, and collection entry motion for Pop.";
                readonly install: "moritzbrantner/ui/pop-rewards";
            }, {
                readonly name: "pop-rewards-extended";
                readonly role: "component";
                readonly description: "Achievements, streaks, completion rings, reward checklists, share success, and reaction bursts.";
                readonly install: "moritzbrantner/ui/pop-rewards-extended";
            }];
            readonly blocks: readonly [];
        };
        readonly motion: {
            readonly profile: "pop";
            readonly packageImport: "@moritzbrantner/ui/components/patterns/theme-motion";
            readonly registryItem: "moritzbrantner/ui/theme-motion";
        };
    };
    readonly pulse: {
        readonly name: "pulse";
        readonly intent: "Kinetic interaction surfaces with faster spatial feedback for selection, expansion, and live state changes.";
        readonly packageStylesheet: "@moritzbrantner/ui/pulse/styles.css";
        readonly tokenNames: readonly ["--ui-motion-hover-y", "--ui-motion-hover-scale", "--ui-motion-press-scale", "--ui-motion-duration-fast", "--ui-motion-duration-base", "--ui-motion-duration-slow", "--ui-motion-ease-standard", "--ui-motion-ease-emphasized", "--ui-motion-enter-y", "--ui-motion-overlay-scale"];
        readonly registry: {
            readonly theme: {
                readonly name: "pulse-theme";
                readonly role: "theme";
                readonly description: "Complete Pulse Tailwind foundation and kinetic motion token contract.";
                readonly install: "moritzbrantner/ui/pulse-theme";
            };
            readonly components: readonly [{
                readonly name: "theme-motion";
                readonly role: "component";
                readonly description: "Motion-enhanced Button, Tabs, and Toast patterns configured for Pulse.";
                readonly install: "moritzbrantner/ui/theme-motion";
            }, {
                readonly name: "pulse-spatial";
                readonly role: "component";
                readonly description: "Morphing dialogs, kinetic lists, spatial selection, expanding cards, breadcrumbs, and panel stacks.";
                readonly install: "moritzbrantner/ui/pulse-spatial";
            }];
            readonly blocks: readonly [];
        };
        readonly motion: {
            readonly profile: "pulse";
            readonly packageImport: "@moritzbrantner/ui/components/patterns/theme-motion";
            readonly registryItem: "moritzbrantner/ui/theme-motion";
        };
    };
};

export { type UiThemeManifest as U, type UiThemeRegistryItem as a, type UiThemeRegistryItemRole as b, type UiThemeTokens as c, type UiTokenName as d, pulseThemeManifest as e, uiTokenNames as f, atlasThemeManifest as g, bobbaThemeManifest as h, paperThemeManifest as i, studioThemeManifest as j, popThemeManifest as p, scholiaThemeManifest as s, uiThemeManifests as u, zleekThemeManifest as z };
