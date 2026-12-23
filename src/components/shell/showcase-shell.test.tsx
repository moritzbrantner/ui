import { fireEvent, render, screen, within } from "@testing-library/react";
import type * as React from "react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, test } from "vitest";

import {
  labCatalog,
  ShowcaseShell,
  showcaseThemeScript,
  showcaseThemeStorageKey,
} from "../../shell";

describe("showcase shell", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = "dark";
  });

  test("links the current project, its navigation, its building blocks and the other projects", () => {
    render(
      <ShowcaseShell
        projects={labCatalog}
        currentId="cloth-lab"
        familyLabel="Labs"
        nav={[{ label: "Garments", href: "/cloth-lab/", active: true }]}
        builtWith={[{ label: "3d-lab", href: "https://github.com/moritzbrantner/3d-lab" }]}
      >
        Cloth
      </ShowcaseShell>,
    );
    expect(screen.getByRole("link", { name: "Garments" }).getAttribute("aria-current")).toBe(
      "page",
    );
    expect(screen.getByRole("link", { name: "Source" }).getAttribute("href")).toBe(
      "https://github.com/moritzbrantner/cloth-lab",
    );
    const footer = within(screen.getByRole("contentinfo"));
    expect(footer.getByRole("link", { name: "3d-lab" })).toBeTruthy();
    expect(footer.getAllByRole("link")).toHaveLength(labCatalog.length + 1);
    expect(footer.getByRole("link", { name: /^Cloth Lab/ }).getAttribute("aria-current")).toBe(
      "true",
    );
  });

  test("renders home and page links with the given component, other sites as plain links", () => {
    const Link = (props: React.ComponentProps<"a">) => <a data-router="" {...props} />;
    const { container } = render(
      <ShowcaseShell
        projects={labCatalog}
        currentId="crdt-lab"
        homeHref="/"
        linkComponent={Link}
        nav={[{ label: "Scenarios", href: "/scenarios/" }]}
      />,
    );
    const routed = [...container.querySelectorAll("[data-router]")];
    expect(routed.map((link) => link.getAttribute("href"))).toEqual(["/", "/scenarios/"]);
  });

  test("keeps the chosen theme for the other sites on this origin", () => {
    render(<ShowcaseShell projects={labCatalog} currentId="crdt-lab" />);
    fireEvent.click(screen.getByRole("switch"));
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem(showcaseThemeStorageKey)).toBe("light");

    document.documentElement.className = "dark";
    // oxlint-disable-next-line no-eval -- runs the inline script exactly as a page would
    (0, eval)(showcaseThemeScript);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  test("renders on the server and rejects unknown projects", () => {
    expect(renderToString(<ShowcaseShell projects={labCatalog} currentId="2d-lab" />)).toContain(
      "2D Lab",
    );
    expect(() => renderToString(<ShowcaseShell projects={labCatalog} currentId="nope" />)).toThrow(
      /Unknown showcase project/,
    );
  });

  test("the lab catalogue has unique ids and only https links", () => {
    expect(new Set(labCatalog.map((lab) => lab.id)).size).toBe(labCatalog.length);
    for (const lab of labCatalog) {
      expect(lab.sourceHref).toMatch(/^https:/);
      expect(lab.href ?? "https:").toMatch(/^https:/);
    }
  });
});
