import { ShowcaseProject } from './components/shell/showcase-shell.js';

/** The public labs. Add a lab here once; every lab lists it after its next `ui` update. */
declare const labCatalog: readonly ShowcaseProject[];

/**
 * Tab title, tab icon and link preview of one project site, for the `metadata`
 * export of a Next.js root layout. Pages add their own `title` and `description`.
 */
declare function showcaseMetadata(projects: readonly ShowcaseProject[], currentId: string): {
    metadataBase?: URL | undefined;
    title: {
        default: string;
        template: string;
    };
    description: string;
    icons: {
        icon: {
            url: string;
            type: string;
        };
    };
    openGraph: {
        url?: string | undefined;
        type: "website";
        siteName: string;
    };
    twitter: {
        card: "summary";
    };
};

declare const showcaseThemeStorageKey = "moritzbrantner-theme";
/**
 * Inline script that applies the stored or system theme before first paint.
 * Static sites on one origin share the stored choice.
 */
declare const showcaseThemeScript: string;

export { showcaseThemeScript as a, showcaseThemeStorageKey as b, labCatalog as l, showcaseMetadata as s };
