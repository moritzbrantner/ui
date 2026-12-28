import { fireEvent, render, screen, within } from "@testing-library/react";
import type * as React from "react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, test, vi } from "vitest";

import {
  labCatalog,
  showcaseMetadata,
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

  test("folds a long list of building blocks on phones and reveals it on request", () => {
    const links = Array.from({ length: 8 }, (_, index) => ({
      label: `part-${index + 1}`,
      href: `https://github.com/moritzbrantner/part-${index + 1}`,
    }));
    const { rerender } = render(
      <ShowcaseShell projects={labCatalog} currentId="cloth-lab" builtWith={links} />,
    );
    // Wider screens show all of them, so they stay in the document.
    expect(screen.getAllByRole("link", { name: /^part-/ })).toHaveLength(8);
    fireEvent.click(screen.getByRole("button", { name: "and 3 more" }));
    expect(screen.queryByRole("button", { name: /more$/ })).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "part-6" }));

    rerender(
      <ShowcaseShell
        key="six"
        projects={labCatalog}
        currentId="cloth-lab"
        builtWith={links.slice(0, 6)}
      />,
    );
    expect(screen.queryByRole("button", { name: /more$/ })).toBeNull();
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

  test("opens a scrolling page row at the current page and marks hidden pages", () => {
    const box = (left: number, width: number) => new DOMRect(left, 0, width, 40);
    const rect = vi
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(function (this: HTMLElement) {
        return this.tagName === "NAV" ? box(0, 300) : box(600, 100);
      });
    const client = vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(300);
    const scroll = vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(900);
    try {
      render(
        <ShowcaseShell
          projects={labCatalog}
          currentId="3d-lab"
          nav={[
            { label: "Lessons", href: "/" },
            { label: "Timing", href: "/timing/", active: true },
          ]}
        />,
      );
      const nav = screen.getByRole("navigation", { name: "3D Lab" });
      expect(nav.scrollLeft).toBe(500);
      fireEvent.scroll(nav);
      expect(nav.hasAttribute("data-more-before")).toBe(true);
      expect(nav.hasAttribute("data-more-after")).toBe(true);
    } finally {
      rect.mockRestore();
      client.mockRestore();
      scroll.mockRestore();
    }
  });

  test("describes a site for its tab and link previews", () => {
    const metadata = showcaseMetadata(labCatalog, "3d-lab");
    expect(metadata.title).toEqual({ default: "3D Lab", template: "%s · 3D Lab" });
    expect(metadata.metadataBase?.href).toBe("https://moritzbrantner.github.io/3d-lab/");
    expect(metadata.openGraph.siteName).toBe("3D Lab");
    expect(metadata.openGraph.images?.[0]).toMatchObject({
      url: "https://moritzbrantner.github.io/ui/previews/3d-lab.png",
      width: 1200,
      height: 630,
    });
    expect(metadata.twitter.card).toBe("summary_large_image");
    const withoutPreview = labCatalog.map((lab) => ({ ...lab, previewHref: undefined }));
    expect(showcaseMetadata(withoutPreview, "3d-lab").twitter).toEqual({ card: "summary" });
    const svg = decodeURIComponent(metadata.icons.icon.url.replace("data:image/svg+xml,", ""));
    const icon = new DOMParser().parseFromString(svg, "image/svg+xml");
    expect(icon.querySelector("text")?.textContent).toBe("3D");
    const icons = labCatalog.map(({ id }) => showcaseMetadata(labCatalog, id).icons.icon.url);
    expect(new Set(icons).size).toBe(labCatalog.length);
    expect(() => showcaseMetadata(labCatalog, "nope")).toThrow(/Unknown showcase project/);
  });

  test("the lab catalogue has unique ids and only https links", () => {
    expect(new Set(labCatalog.map((lab) => lab.id)).size).toBe(labCatalog.length);
    for (const lab of labCatalog) {
      expect(lab.sourceHref).toMatch(/^https:/);
      expect(lab.href ?? "https:").toMatch(/^https:/);
    }
  });
});
