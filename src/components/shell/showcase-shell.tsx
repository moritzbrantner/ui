"use client";

import * as React from "react";
import { ChevronDownIcon, ExternalLinkIcon } from "lucide-react";

import { cn } from "../../lib/cn";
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
  /** Plural name of the family, used for the directory. */
  familyLabel?: string;
};

export const showcaseThemeStorageKey = "moritzbrantner-theme";

/**
 * Inline script that applies the stored or system theme before first paint.
 * Static sites on one origin share the stored choice.
 */
export const showcaseThemeScript = `(()=>{let t;try{t=localStorage.getItem(${JSON.stringify(showcaseThemeStorageKey)})}catch{}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";const r=document.documentElement;r.classList.toggle("dark",t==="dark");r.style.colorScheme=t})()`;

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

function ProjectLink({ project, current }: { project: ShowcaseProject; current: boolean }) {
  return (
    <a
      href={project.href ?? project.sourceHref}
      aria-current={current ? "true" : undefined}
      className="grid gap-0.5 rounded-md px-2 py-1.5 outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-[current=true]:bg-accent"
    >
      <span className="text-sm font-medium">{project.name}</span>
      <span className="text-xs leading-5 text-muted-foreground">{project.summary}</span>
    </a>
  );
}

export type ShowcaseDirectoryProps = React.ComponentPropsWithoutRef<"div"> & {
  projects: readonly ShowcaseProject[];
  currentId?: string;
};

/** Lists a project family grouped by topic. */
export function ShowcaseDirectory({
  projects,
  currentId,
  className,
  ...props
}: ShowcaseDirectoryProps) {
  return (
    <div
      data-slot="showcase-directory"
      className={cn("grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4", className)}
      {...props}
    >
      {groupByTopic(projects).map(([topic, entries]) => (
        <section key={topic} className="grid content-start gap-1">
          <h3 className="px-2 text-xs font-medium text-muted-foreground">{topic}</h3>
          {entries.map((project) => (
            <ProjectLink key={project.id} project={project} current={project.id === currentId} />
          ))}
        </section>
      ))}
    </div>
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
        <div className="mx-auto flex w-full max-w-[90rem] flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2 md:px-6">
          <a
            href={homeHref ?? current.href ?? current.sourceHref}
            className="flex min-h-10 items-center font-semibold"
          >
            {current.name}
          </a>
          {nav.length > 0 ? (
            <nav
              aria-label={current.name}
              className="order-last flex w-full min-w-0 gap-1 overflow-x-auto md:order-none md:w-auto md:flex-1"
            >
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className="flex min-h-10 shrink-0 items-center rounded-md px-3 text-sm text-muted-foreground hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          ) : null}
          <div className="ml-auto flex items-center gap-2">
            <Popover>
              <PopoverTrigger className="flex min-h-10 items-center gap-1 rounded-md px-3 text-sm hover:bg-accent">
                {familyLabel}
                <ChevronDownIcon aria-hidden="true" className="size-4" />
              </PopoverTrigger>
              <PopoverContent align="end" className="w-[44rem]" aria-label={familyLabel}>
                <ShowcaseDirectory
                  projects={projects}
                  currentId={currentId}
                  className="lg:grid-cols-2"
                />
              </PopoverContent>
            </Popover>
            <a
              href={current.sourceHref}
              className="flex min-h-10 items-center gap-1 rounded-md px-3 text-sm hover:bg-accent"
            >
              Source
              <ExternalLinkIcon aria-hidden="true" className="size-3.5" />
            </a>
            <ThemeModeSwitch mode={theme} onModeChange={applyTheme} />
          </div>
        </div>
      </header>
      <div id="content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </div>
      <footer className="border-t border-border">
        <div className="mx-auto grid w-full max-w-[90rem] gap-8 px-4 py-8 md:px-6">
          {builtWith.length > 0 ? (
            <section className="grid gap-2">
              <h2 className="px-2 text-sm font-semibold">Built with</h2>
              <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
                {builtWith.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="grid gap-0.5 rounded-md px-2 py-1.5 hover:bg-accent"
                    >
                      <span className="text-sm font-medium">{link.label}</span>
                      {link.description ? (
                        <span className="text-xs leading-5 text-muted-foreground">
                          {link.description}
                        </span>
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <section className="grid gap-3">
            <h2 className="px-2 text-sm font-semibold">{familyLabel}</h2>
            <ShowcaseDirectory projects={projects} currentId={currentId} />
          </section>
        </div>
      </footer>
    </div>
  );
}
