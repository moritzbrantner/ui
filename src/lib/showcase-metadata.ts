import type { ShowcaseProject } from "../components/shell/showcase-shell";

const iconColors = ["#6d28d9", "#0f766e", "#1d4ed8", "#be185d", "#b45309", "#15803d"];

/** Tab icon with the first two letters of the name, colored by topic. */
function iconFor(project: ShowcaseProject, projects: readonly ShowcaseProject[]) {
  const topics = [...new Set(projects.map(({ topic }) => topic))];
  const color = iconColors[topics.indexOf(project.topic) % iconColors.length];
  const letters = (project.name.match(/[\p{L}\p{N}]/gu) ?? []).slice(0, 2).join("");
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${color}"/><text x="16" y="22.5" text-anchor="middle" font-family="system-ui,sans-serif" font-size="18" font-weight="700" fill="#fff">${letters}</text></svg>`,
  )}`;
}

/**
 * Tab title, tab icon and link preview of one project site, for the `metadata`
 * export of a Next.js root layout. Pages add their own `title` and `description`.
 */
export function showcaseMetadata(projects: readonly ShowcaseProject[], currentId: string) {
  const project = projects.find(({ id }) => id === currentId);
  if (!project) throw new Error(`Unknown showcase project: ${currentId}`);
  const { href, name, summary } = project;

  return {
    title: { default: name, template: `%s · ${name}` },
    description: summary,
    icons: { icon: { url: iconFor(project, projects), type: "image/svg+xml" } },
    // Next.js fills the preview title and description from each page.
    openGraph: { type: "website" as const, siteName: name, ...(href ? { url: "./" } : {}) },
    twitter: { card: "summary" as const },
    ...(href ? { metadataBase: new URL(href) } : {}),
  };
}
