import type { Meta, StoryObj } from "@storybook/react-vite";

import { buttonVariants } from "./lib/button-variants";
import { uiThemeLabels, uiThemeProfiles } from "./themes";

const meta = {
  title: "Overview",
  parameters: { layout: "fullscreen" },
  tags: ["test"],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

const componentLinks = [
  ["Buttons", "components-actions-button--variants", "Variants, sizes and states."],
  ["Forms and filters", "components-forms-inputs-filter-bar--default", "Inputs, filters, queries."],
  ["Dialogs", "components-overlays-dialog--opens-on-interaction", "Dialogs, sheets and menus."],
  ["Data grid", "components-data-display-data-grid--default", "Sort, select and compare rows."],
  ["Editor workbench", "components-editors-editor-workbench--reference", "Panes and inspectors."],
  ["Page frame", "shell-showcase-shell--labs", "The header and footer of the lab sites."],
] as const;

/** Opens a story in the surrounding Storybook, not inside the preview frame. */
function storyHref(id: string, theme?: string) {
  return `./?path=/story/${id}${theme ? `&globals=designSystem:${theme}` : ""}`;
}

function StoryLink({ href, name, text }: { href: string; name: string; text: string }) {
  return (
    <li>
      <a
        href={href}
        target="_top"
        className="grid h-full content-start gap-1 rounded-md border border-border p-4 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="font-medium">{name}</span>
        <span className="text-sm text-muted-foreground">{text}</span>
      </a>
    </li>
  );
}

export const Welcome: Story = {
  render: () => (
    <main className="mx-auto grid min-h-dvh max-w-5xl content-start gap-10 bg-background px-4 py-8 text-foreground sm:px-6 sm:py-12">
      <header className="grid justify-items-start gap-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">@moritzbrantner/ui</h1>
        <p className="max-w-2xl leading-7 text-muted-foreground">
          React components in eight themes, built on Tailwind 4. Try each component here, and switch
          theme, density, radius and light or dark in the toolbar above.
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            href="https://github.com/moritzbrantner/ui#install"
            target="_top"
            className={buttonVariants()}
          >
            Install
          </a>
          <a
            href="https://github.com/moritzbrantner/ui"
            target="_top"
            className={buttonVariants({ variant: "outline" })}
          >
            Source on GitHub
          </a>
        </div>
      </header>
      <section className="grid gap-3">
        <h2 className="text-xl font-semibold">Components</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {componentLinks.map(([name, id, text]) => (
            <StoryLink key={id} href={storyHref(id)} name={name} text={text} />
          ))}
        </ul>
      </section>
      <section className="grid gap-3">
        <h2 className="text-xl font-semibold">Themes</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {Object.values(uiThemeProfiles).map(({ name, description }) => (
            <StoryLink
              key={name}
              href={storyHref(`design-system-theme-catalog--${name}`, name)}
              name={uiThemeLabels[name]}
              text={description}
            />
          ))}
        </ul>
      </section>
    </main>
  ),
};
