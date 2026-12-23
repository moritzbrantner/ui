import { existsSync, readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ColumnDef } from "@tanstack/react-table";
import * as React from "react";
import { describe, expect, test, vi } from "vitest";

import {
  Button,
  ButtonGroup,
  ButtonGroupText,
  Calendar,
  CalendarCardDays,
  CalendarCardDayButton,
  CalendarDayButton,
  type CalendarCellComponentProps,
  type CalendarDayComponentProps,
  type CalendarIcsData,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CodeBlock,
  CodeBlockCode,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
  CommandShortcut,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
  cn,
  CopyButton,
  DatePicker,
  DateRangePicker,
  DescriptionList,
  DescriptionListDetail,
  DescriptionListItem,
  DescriptionListTerm,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DotsSpinner,
  Dropzone,
  DropzoneContent,
  DropzoneDefaultIcon,
  DropzoneDescription,
  DropzoneIcon,
  DropzoneInput,
  DropzoneTitle,
  DropdownMenuShortcut,
  Empty,
  EmptyDescription,
  EmptyTitle,
  Kbd,
  LoadingBar,
  MenubarShortcut,
  MobileSlide,
  MobileSlideBody,
  MobileSlideClose,
  MobileSlideContent,
  MobileSlideDescription,
  MobileSlideFooter,
  MobileSlideHeader,
  MobileSlideTitle,
  MobileSlideTrigger,
  Spinner,
  PulseSpinner,
  Stat,
  StatDelta,
  StatGroup,
  StatLabel,
  StatValue,
  Stepper,
  StepperConnector,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperTitle,
  Switch,
  Toggle,
  ToggleSetting,
  Toolbar,
  ToolbarGroup,
  ToolbarSpacer,
  ToolbarTitle,
  defaultUiThemeName,
  themeConfig,
  uiThemeLabels,
  uiThemeNames,
  type UiThemeName,
} from "../../index";
import { DataGrid, DataGridColumnHeader } from "../../data";
import {
  ActionBar,
  PageActions,
  PageContent,
  PageDescription,
  PageHeader,
  PageShell,
  PageTitle,
  Navbar,
  type NavbarGroup,
  SectionGrid,
  Surface,
  SurfaceContent,
  SurfaceDescription,
  SurfaceHeader,
  SurfaceTitle,
} from "../../shell";
import {
  Chat,
  ChatBubble,
  ChatComposer,
  ChatComposerInput,
  ChatHeader,
  ChatMessage,
  ChatMessageAvatar,
  ChatMessageContent,
  ChatMessageMeta,
  ChatSendButton,
  ChatThread,
  ChatTitle,
} from "../../social";
import {
  AnnotationCanvas,
  type AnnotationCanvasAnnotation,
  type AnnotationCanvasTool,
  AssetBrowser,
  type AssetBrowserItem,
  DocumentViewer,
  type DocumentViewerHighlight,
  type DocumentViewerPageData,
  QueryBuilder,
  evaluateQueryBuilderExpression,
  serializeQueryBuilderExpression,
  type QueryBuilderExpression,
  type QueryBuilderField,
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineIndicator,
  TimelineItem,
  TimelineTitle,
} from "../../labs";
import { AtlasTheme, atlasTheme, uiTheme as atlasUiTheme } from "../../atlas";
import { BobbaTheme, bobbaTheme, uiTheme as bobbaUiTheme } from "../../bobba";
import { PaperTheme, paperTheme, uiTheme as paperUiTheme } from "../../paper";
import { StudioTheme, studioTheme, uiTheme as studioUiTheme } from "../../studio";
import { ZleekTheme, uiTheme as zleekUiTheme, zleekTheme } from "../../zleek";
import { Button as BobbaButton, Button as ZleekButton } from "./button";

const shadcnBasicComponentFiles = [
  "accordion",
  "alert",
  "alert-dialog",
  "aspect-ratio",
  "avatar",
  "badge",
  "breadcrumb",
  "button",
  "button-group",
  "calendar",
  "card",
  "carousel",
  "checkbox",
  "collapsible",
  "combobox",
  "command",
  "context-menu",
  "date-picker",
  "dialog",
  "direction",
  "drawer",
  "dropdown-menu",
  "empty",
  "field",
  "hover-card",
  "input",
  "input-group",
  "input-otp",
  "item",
  "kbd",
  "label",
  "loading-bar",
  "menubar",
  "native-select",
  "navigation-menu",
  "pagination",
  "popover",
  "progress",
  "radio-group",
  "resizable",
  "scroll-area",
  "select",
  "separator",
  "sheet",
  "sidebar",
  "skeleton",
  "slider",
  "sonner",
  "spinner",
  "switch",
  "table",
  "tabs",
  "textarea",
  "toast",
  "toggle",
  "toggle-group",
  "tooltip",
  "typography",
] as const;

const calendarIcsData = [
  "vcalendar",
  [
    ["version", {}, "text", "2.0"],
    ["prodid", {}, "text", "-//platform-packages//Calendar Test//EN"],
  ],
  [
    [
      "vevent",
      [
        ["uid", {}, "text", "design-sync"],
        ["summary", {}, "text", "Design sync"],
        ["dtstart", {}, "date-time", "2026-04-15T09:00:00Z"],
        ["dtend", {}, "date-time", "2026-04-15T09:30:00Z"],
      ],
      [],
    ],
    [
      "vevent",
      [
        ["uid", {}, "text", "release-window"],
        ["summary", {}, "text", "Release window"],
        ["dtstart", {}, "date", "2026-04-18"],
        ["dtend", {}, "date", "2026-04-20"],
      ],
      [],
    ],
    [
      "vevent",
      [
        ["uid", {}, "text", "product-summit"],
        ["summary", {}, "text", "Product summit"],
        ["dtstart", {}, "date", "2026-04-21"],
        ["dtend", {}, "date", "2026-04-24"],
      ],
      [],
    ],
    [
      "vevent",
      [
        ["uid", {}, "text", "company-holiday"],
        ["summary", {}, "text", "Company holiday"],
        ["dtstart", {}, "date", "2026-04-27"],
        ["dtend", {}, "date", "2026-04-28"],
      ],
      [],
    ],
  ],
] as const satisfies CalendarIcsData;

const navigationGroups = [
  {
    id: "discover",
    label: "Discover",
    eyebrow: "Public",
    description: "Open routes for visitors.",
    items: [
      {
        id: "about",
        label: "About",
        href: "#about",
        description: "Project overview and status.",
      },
      {
        id: "story",
        label: "Story Demo",
        href: "#story",
        description: "Narrative component preview.",
      },
    ],
  },
  {
    id: "workspace",
    label: "Workspace",
    items: [
      {
        id: "people",
        label: "People",
        href: "#people",
        description: "Directory and profiles.",
      },
      {
        id: "forms",
        label: "Forms",
        href: "#forms",
      },
    ],
  },
] as const satisfies NavbarGroup[];

function createRect({
  left,
  top,
  width,
  height,
}: {
  left: number;
  top: number;
  width: number;
  height: number;
}) {
  return {
    bottom: top + height,
    height,
    left,
    right: left + width,
    top,
    width,
    x: left,
    y: top,
    toJSON() {
      return this;
    },
  } as DOMRect;
}

describe("@moritzbrantner/ui calendar", () => {
  test("keeps its DOM and focus when the parent re-renders", () => {
    function ControlledCalendar() {
      const [selected, setSelected] = React.useState<Date | undefined>();
      const [month, setMonth] = React.useState(new Date(2026, 3, 1));

      return (
        <Calendar
          mode="single"
          month={month}
          onMonthChange={setMonth}
          selected={selected}
          onSelect={setSelected}
          showWeekNumber
        />
      );
    }

    const { container } = render(<ControlledCalendar />);
    const root = container.querySelector("[data-slot='calendar']");
    const nextMonth = screen.getByRole("button", { name: /next month/i });

    nextMonth.focus();
    fireEvent.click(nextMonth);

    expect(screen.getByText("May 2026")).toBeTruthy();
    expect(container.querySelector("[data-slot='calendar']")).toBe(root);
    expect(document.activeElement).toBe(nextMonth);

    const day = container.querySelector<HTMLButtonElement>("[data-day='2026-05-15'] button");
    fireEvent.click(day!);

    expect(container.querySelector("[data-day='2026-05-15'] button")).toBe(day);
  });

  test("date pickers open on the month of the selected value", () => {
    render(
      <>
        <DatePicker defaultValue={new Date(1990, 4, 17)} />
        <DateRangePicker defaultValue={{ from: new Date(1991, 6, 3), to: new Date(1991, 6, 9) }} />
      </>,
    );

    fireEvent.click(screen.getByRole("button", { name: /May 17th, 1990/ }));
    expect(screen.getByRole("grid", { name: "May 1990" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Jul 03, 1991/, hidden: true }));
    expect(screen.getByRole("grid", { name: "July 1991" })).toBeTruthy();
  });

  test("renders a custom calendar cell component", () => {
    function CustomCell({ children, events = [], ...props }: CalendarCellComponentProps) {
      return (
        <CalendarDayButton {...props}>
          {children}
          <span data-testid={`cell-${props.day.date.getDate()}`}>marker</span>
          {events.some((event) => event.summary === "Design sync") ? (
            <span data-testid="design-sync-event">event</span>
          ) : null}
        </CalendarDayButton>
      );
    }

    render(
      <Calendar
        defaultMonth={new Date(2026, 3, 1)}
        mode="single"
        showOutsideDays={false}
        cellComponent={CustomCell}
        icsData={calendarIcsData}
      />,
    );

    expect(screen.getByTestId("cell-15")).toBeTruthy();
    expect(screen.getByTestId("design-sync-event")).toBeTruthy();
  });

  test("renders a custom calendar day component through the day component API", () => {
    function CustomDay(props: CalendarDayComponentProps) {
      return (
        <CalendarDayButton {...props}>
          {props.children}
          <span data-testid={`day-${props.day.date.getDate()}`}>custom</span>
        </CalendarDayButton>
      );
    }

    const { container } = render(
      <Calendar
        defaultMonth={new Date(2026, 3, 1)}
        mode="single"
        showOutsideDays={false}
        dayComponent={CustomDay}
      />,
    );

    expect(screen.getByTestId("day-15")).toBeTruthy();
    expect(container.querySelector("[data-day='2026-04-15']")?.className).toContain(
      "size-(--cell-size)",
    );
  });

  test("marks range endpoints for rounded range styling", () => {
    const { container } = render(
      <Calendar
        defaultMonth={new Date(2026, 3, 1)}
        mode="range"
        showOutsideDays={false}
        selected={{
          from: new Date(2026, 3, 14),
          to: new Date(2026, 3, 18),
        }}
      />,
    );

    const rangeStart = container.querySelector("[data-range-start='true']");
    const rangeEnd = container.querySelector("[data-range-end='true']");

    expect(rangeStart).toBeTruthy();
    expect(rangeEnd).toBeTruthy();
    expect(rangeStart?.className).toContain("data-[range-start=true]:rounded-l-(--cell-radius)");
    expect(rangeEnd?.className).toContain("data-[range-end=true]:rounded-r-(--cell-radius)");
  });

  test("renders event summaries from jcal data", () => {
    render(
      <Calendar
        defaultMonth={new Date(2026, 3, 1)}
        mode="single"
        showOutsideDays={false}
        icsData={calendarIcsData}
      />,
    );

    expect(screen.getAllByText(/Design sync/).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Release window").length).toBeGreaterThan(1);
  });

  test("renders the dedicated card-day calendar component with listed events", () => {
    const { container } = render(
      <CalendarCardDays
        defaultMonth={new Date(2026, 3, 1)}
        mode="single"
        showOutsideDays={false}
        icsData={calendarIcsData}
      />,
    );

    const calendar = container.querySelector("[data-slot='calendar']");
    const eventDay = container.querySelector("[data-has-events='true']");

    expect(calendar?.className).toContain("overflow-x-auto");
    expect(eventDay?.className).toContain("bg-card");
    expect(eventDay?.className).toContain("min-h-36");
    expect(screen.getAllByText(/Design sync/).length).toBeGreaterThan(0);
    expect(screen.getAllByText("All day").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Product summit").length).toBe(3);
    expect(screen.getAllByText("No events").length).toBeGreaterThan(0);

    const multiDaySegments = container.querySelectorAll("[data-multi-day-event='true']");
    const startSegment = container.querySelector("[data-calendar-event-segment='start']");
    const middleSegment = container.querySelector("[data-calendar-event-segment='middle']");
    const endSegment = container.querySelector("[data-calendar-event-segment='end']");

    expect(multiDaySegments.length).toBeGreaterThan(2);
    expect(startSegment?.className).toContain("[clip-path:polygon(0_50%");
    expect(middleSegment).toBeTruthy();
    expect(endSegment?.className).toContain("100%_50%");
  });

  test("exports the calendar card day component for custom layouts", () => {
    const { container } = render(
      <Calendar
        defaultMonth={new Date(2026, 3, 1)}
        mode="single"
        showOutsideDays={false}
        dayComponent={CalendarCardDayButton}
        icsData={calendarIcsData}
      />,
    );

    expect(container.querySelector("[data-has-events='true']")?.className).toContain("bg-card");
    expect(screen.getAllByText(/Design sync/).length).toBeGreaterThan(0);
  });
});
