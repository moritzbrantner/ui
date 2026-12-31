import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";

import { Button } from "./components/stable/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/stable/card";
import { Input } from "./components/stable/input";
import { UiTheme, builtInUiThemeNames, uiThemeLabels } from "./themes";
import { uiDensityNames } from "./token-metadata";

import themeScopesStyles from "../theme-scopes.css?inline";

const meta = {
  title: "Design System/Density",
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs", "test"],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

/** The controls whose size follows the density. `visual/density.spec.ts` measures them. */
function DensityControls({ label, ...props }: ComponentProps<"div"> & { label: string }) {
  return (
    <div {...props}>
      <Card>
        <CardHeader>
          <CardTitle>{label}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-[var(--ui-surface-gap)]">
          <Input aria-label={`${label}: project name`} defaultValue="Atlas migration" />
          <div className="flex flex-wrap gap-[var(--ui-control-gap)]">
            <Button>Save</Button>
            <Button size="lg" variant="outline">
              Publish
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/**
 * `data-ui-density` on part of a page. The first block has no attribute and follows the page; the
 * Storybook density toolbar sets the attribute on the root element.
 */
export const OnAnyElement: Story = {
  render: () => (
    <div className="grid gap-4 bg-background p-4 text-foreground lg:grid-cols-4">
      <DensityControls data-testid="density-page" label="Page density" />
      {uiDensityNames.map((density) => (
        <DensityControls
          key={density}
          data-testid={`density-nested-${density}`}
          data-ui-density={density}
          label={`${density} on a div`}
        />
      ))}
    </div>
  ),
};

/**
 * The same inside theme scopes from `theme-scopes.css`: per theme, the first row has the attribute
 * on the scope itself, the second row on a `div` inside the scope.
 */
export const InsideThemeScopes: Story = {
  decorators: [
    (Story) => (
      <>
        <style>{themeScopesStyles}</style>
        <Story />
      </>
    ),
  ],
  render: () => (
    <div className="grid gap-4 bg-muted/40 p-4">
      {builtInUiThemeNames.map((theme) => (
        <div key={theme} className="grid gap-4 lg:grid-cols-3">
          {uiDensityNames.map((density) => (
            <UiTheme
              key={density}
              theme={theme}
              className="bg-background p-4 text-foreground"
              data-testid={`density-scope-${theme}-${density}`}
              data-ui-density={density}
            >
              <DensityControls label={`${uiThemeLabels[theme]}: ${density} on the scope`} />
            </UiTheme>
          ))}
          {uiDensityNames.map((density) => (
            <UiTheme key={density} theme={theme} className="bg-background p-4 text-foreground">
              <DensityControls
                data-testid={`density-nested-${theme}-${density}`}
                data-ui-density={density}
                label={`${uiThemeLabels[theme]}: ${density} on a div`}
              />
            </UiTheme>
          ))}
        </div>
      ))}
    </div>
  ),
};
