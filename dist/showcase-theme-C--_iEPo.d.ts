import { ShowcaseProject } from './components/shell/showcase-shell.js';

/** The public labs. Add a lab here once; every lab lists it after its next `ui` update. */
declare const labCatalog: readonly ShowcaseProject[];

declare const showcaseThemeStorageKey = "moritzbrantner-theme";
/**
 * Inline script that applies the stored or system theme before first paint.
 * Static sites on one origin share the stored choice.
 */
declare const showcaseThemeScript: string;

export { showcaseThemeStorageKey as a, labCatalog as l, showcaseThemeScript as s };
