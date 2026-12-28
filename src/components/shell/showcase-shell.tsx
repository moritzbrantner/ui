"use client";

import * as React from "react";
import { ChevronDownIcon, ExternalLinkIcon } from "lucide-react";

import { cn } from "../../lib/cn";
import { showcaseThemeStorageKey } from "../../lib/showcase-theme";
import { Popover, PopoverContent, PopoverTrigger } from "../stable/popover";
import { ThemeModeSwitch, type ThemeMode } from "../stable/theme-mode-switch";

/** One entry of a project family, for example a lab, a game or a tool. */
export type ShowcaseProject = {
  id: string;
  name: string;
  summary: string;
  /** Groups projects in the directory. */
  topic: string;
  /** Published site. Projects without one link to their source. */
  href?: string;
  /** Absolute URL of a 1200 by 630 image for link previews. */
  previewHref?: string;
  sourceHref: string;
};

export type ShowcaseLink = {
  label: string;
  href: string;
  /** What the linked work contributes here. */
  description?: string;
};

export type ShowcaseNavItem = {
  label: string;
  href: string;
  active?: boolean;
};

export type ShowcaseShellProps = React.ComponentPropsWithoutRef<"div"> & {
  projects: readonly ShowcaseProject[];
  currentId: string;
  /** Home of the current project. Defaults to its published site. */
  homeHref?: string;
  nav?: readonly ShowcaseNavItem[];
  /** Own packages and projects this one is built with. */
  builtWith?: readonly ShowcaseLink[];
  /** Renders the home and page links, for example a router link. Defaults to `a`. */
  linkComponent?: React.ElementType;
  /** Plural name of the family, used for the directory. */
  familyLabel?: string;
};

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function readTheme(): ThemeMode {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyTheme(mode: ThemeMode) {
  document.documentElement.classList.toggle("dark", mode === "dark");
  document.documentElement.style.colorScheme = mode;
  try {
    localStorage.setItem(showcaseThemeStorageKey, mode);
  } catch {
    // Storage can be blocked; the choice then lasts for this page only.
  }
}

/** Current theme of the document, for canvases that cannot read CSS variables. */
export function useShowcaseTheme(): ThemeMode {
  return React.useSyncExternalStore(subscribeToTheme, readTheme, () => "dark" as ThemeMode);
}

function groupByTopic(projects: readonly ShowcaseProject[]) {
  const topics = new Map<string, ShowcaseProject[]>();
  for (const project of projects) {
    const group = topics.get(project.topic);
    if (group) group.push(project);
    else topics.set(project.topic, [project]);
  }
  return [...topics];
}

function ProjectLink({
  project,
  current,
  compact,
}: {
  project: ShowcaseProject;
  current: boolean;
  compact: boolean;
}) {
  return (
    <a
      href={project.href ?? project.sourceHref}
      aria-current={current ? "true" : undefined}
      className={cn(
        "grid gap-0.5 rounded-md px-2 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-ring hover:bg-muted aria-[current=true]:bg-muted",
        compact && "max-sm:min-h-10 max-sm:content-center",
      )}
    >
      <span className="text-sm font-medium">{project.name}</span>
      <span className={cn("text-xs leading-5 text-muted-foreground", compact && "max-sm:hidden")}>
        {project.summary}
      </span>
    </a>
  );
}

export type ShowcaseDirectoryProps = React.ComponentPropsWithoutRef<"div"> & {
  projects: readonly ShowcaseProject[];
  currentId?: string;
  /** On phones, lists the names only, two per row. */
  compact?: boolean;
};

/** Lists a project family grouped by topic. */
export function ShowcaseDirectory({
  projects,
  currentId,
  compact = false,
  className,
  ...props
}: ShowcaseDirectoryProps) {
  return (
    <div
      data-slot="showcase-directory"
      className={cn(
        "grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4",
        compact && "max-sm:grid-cols-2 max-sm:gap-x-2 max-sm:gap-y-0",
        className,
      )}
      {...props}
    >
      {groupByTopic(projects).map(([topic, entries]) => (
        <section
          key={topic}
          className={cn("grid content-start gap-1", compact && "max-sm:contents")}
        >
          <h3
            className={cn(
              "px-2 text-xs font-medium text-muted-foreground",
              compact && "max-sm:sr-only",
            )}
          >
            {topic}
          </h3>
          {entries.map((project) => (
            <ProjectLink
              key={project.id}
              project={project}
              current={project.id === currentId}
              compact={compact}
            />
          ))}
        </section>
      ))}
    </div>
  );
}

/**
 * Page links in one row. On narrow screens the row scrolls: it opens at the
 * current page and fades where more pages follow.
 */
function ShowcaseNav({
  label,
  items,
  linkComponent: LinkComponent,
}: {
  label: string;
  items: readonly ShowcaseNavItem[];
  linkComponent: React.ElementType;
}) {
  const ref = React.useRef<HTMLElement>(null);
  const [hidden, setHidden] = React.useState({ before: false, after: false });
  const activeHref = items.find((item) => item.active)?.href;

  React.useEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    const update = () => {
      const before = nav.scrollLeft > 1;
      const after = nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 1;
      setHidden((previous) =>
        previous.before === before && previous.after === after ? previous : { before, after },
      );
    };
    update();
    nav.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      nav.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items.length]);

  React.useEffect(() => {
    const nav = ref.current;
    const active = nav?.querySelector("[aria-current=page]");
    if (!nav || !active) return;
    const navBox = nav.getBoundingClientRect();
    const activeBox = active.getBoundingClientRect();
    // Scrolls the row only; scrollIntoView would also move the page.
    nav.scrollLeft += activeBox.left - navBox.left - (navBox.width - activeBox.width) / 2;
  }, [activeHref]);

  return (
    <nav
      ref={ref}
      aria-label={label}
      data-slot="showcase-nav"
      data-more-before={hidden.before || undefined}
      data-more-after={hidden.after || undefined}
      className="order-last col-span-2 flex min-w-0 scroll-px-10 gap-1 overflow-x-auto data-more-after:mask-r-from-85% data-more-before:mask-l-from-85% md:order-none md:flex-1"
    >
      {items.map((item) => (
        <LinkComponent
          key={item.href}
          href={item.href}
          aria-current={item.active ? "page" : undefined}
          className="flex min-h-10 shrink-0 items-center rounded-md px-3 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-[current=page]:bg-muted aria-[current=page]:text-foreground"
        >
          {item.label}
        </LinkComponent>
      ))}
    </nav>
  );
}

/** Six names fit in two lines of a phone. With more, five and the "more" button do. */
const phoneBuiltWithLimit = 6;
const phoneBuiltWithFolded = 5;

/** On phones, the names only, side by side in two lines. Wider screens show every link. */
function BuiltWith({ links }: { links: readonly ShowcaseLink[] }) {
  const [expanded, setExpanded] = React.useState(false);
  const firstRevealed = React.useRef<HTMLAnchorElement>(null);
  const shown =
    expanded || links.length <= phoneBuiltWithLimit ? links.length : phoneBuiltWithFolded;

  // The button is gone after the press, so the focus moves on to the first new link.
  React.useEffect(() => {
    if (expanded) firstRevealed.current?.focus();
  }, [expanded]);

  return (
    <section data-slot="showcase-built-with" className="grid gap-2 max-sm:gap-1">
      <h2 className="px-2 text-sm font-semibold">Built with</h2>
      <ul className="grid gap-1 max-sm:flex max-sm:flex-wrap max-sm:gap-0 max-sm:px-0.5 sm:grid-cols-2 lg:grid-cols-4">
        {links.map((link, index) => (
          <li
            key={`${link.label} ${link.href}`}
            className={index < shown ? undefined : "max-sm:hidden"}
          >
            <a
              ref={index === phoneBuiltWithFolded ? firstRevealed : undefined}
              href={link.href}
              className="grid gap-0.5 rounded-md px-2 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-ring hover:bg-muted max-sm:min-h-10 max-sm:min-w-10 max-sm:content-center max-sm:px-1.5"
            >
              <span className="text-sm font-medium">{link.label}</span>
              {link.description ? (
                <span className="text-xs leading-5 text-muted-foreground max-sm:hidden">
                  {link.description}
                </span>
              ) : null}
            </a>
          </li>
        ))}
        {shown < links.length ? (
          <li className="sm:hidden">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="min-h-10 rounded-md px-1.5 text-sm text-muted-foreground underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring hover:text-foreground"
            >
              and {links.length - shown} more
            </button>
          </li>
        ) : null}
      </ul>
    </section>
  );
}

/**
 * Shared header and footer that connect the sites of one project family.
 * The page inside renders its own `main`, for example through `PageContent`.
 */
export function ShowcaseShell({
  projects,
  currentId,
  homeHref,
  nav = [],
  builtWith = [],
  linkComponent: LinkComponent = "a",
  familyLabel = "Projects",
  className,
  children,
  ...props
}: ShowcaseShellProps) {
  const theme = useShowcaseTheme();
  const current = projects.find((project) => project.id === currentId);
  if (!current) throw new Error(`Unknown showcase project: ${currentId}`);

  return (
    <div
      data-slot="showcase-shell"
      className={cn("flex min-h-dvh flex-col bg-background text-foreground", className)}
      {...props}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-3"
      >
        Skip to content
      </a>
      <header className="border-b border-border">
        <div className="mx-auto grid w-full max-w-[90rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 px-4 py-1 md:flex md:gap-x-4 md:px-6 md:py-2">
          <LinkComponent
            href={homeHref ?? current.href ?? current.sourceHref}
            className="flex min-h-10 min-w-0 items-center rounded-md font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="truncate">{current.name}</span>
          </LinkComponent>
          {nav.length > 0 ? (
            <ShowcaseNav label={current.name} items={nav} linkComponent={LinkComponent} />
          ) : null}
          <div className="ml-auto flex items-center md:gap-2">
            <Popover>
              <PopoverTrigger className="flex min-h-10 items-center gap-1 rounded-md px-2 md:px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring hover:bg-muted">
                {familyLabel}
                <ChevronDownIcon aria-hidden="true" className="size-4" />
              </PopoverTrigger>
              <PopoverContent
                align="end"
                collisionPadding={16}
                className="w-[44rem]"
                aria-label={familyLabel}
              >
                <ShowcaseDirectory
                  projects={projects}
                  currentId={currentId}
                  className="lg:grid-cols-2"
                />
              </PopoverContent>
            </Popover>
            <a
              href={current.sourceHref}
              className="flex min-h-10 items-center gap-1 rounded-md px-2 md:px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring hover:bg-muted"
            >
              Source
              <ExternalLinkIcon aria-hidden="true" className="size-3.5 max-md:hidden" />
            </a>
            <ThemeModeSwitch mode={theme} onModeChange={applyTheme} className="max-md:ml-1" />
          </div>
        </div>
      </header>
      <div id="content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </div>
      <footer className="border-t border-border">
        <div className="mx-auto grid w-full max-w-[90rem] gap-8 px-4 py-8 max-sm:gap-6 max-sm:py-6 md:px-6">
          {builtWith.length > 0 ? <BuiltWith links={builtWith} /> : null}
          <section className="grid gap-3 max-sm:gap-1">
            <h2 className="px-2 text-sm font-semibold">{familyLabel}</h2>
            <ShowcaseDirectory projects={projects} currentId={currentId} compact />
          </section>
        </div>
      </footer>
    </div>
  );
}
