import * as React from 'react';
import { DayPicker, DayButton, Locale } from 'react-day-picker';
import { Button } from './button.js';
import 'class-variance-authority';
import './button-variants.js';
import 'class-variance-authority/types';

type CalendarIcsProperty = [
    name: string,
    parameters: Record<string, string | string[]>,
    valueType: string,
    value: unknown
];
type CalendarIcsComponent = [
    name: string,
    properties: CalendarIcsProperty[],
    components: CalendarIcsComponent[]
];
type CalendarIcsData = CalendarIcsComponent;
type CalendarEvent = {
    uid?: string;
    summary?: string;
    description?: string;
    location?: string;
    start: Date;
    end?: Date;
    isAllDay: boolean;
};
type CalendarCellComponentProps = React.ComponentProps<typeof DayButton> & {
    locale?: Partial<Locale>;
    events?: CalendarEvent[];
    maxEventsPerDay?: number;
};
type CalendarDayComponentProps = CalendarCellComponentProps;
type CalendarVariant = "default" | "cards";
type CalendarProps = React.ComponentProps<typeof DayPicker> & {
    buttonVariant?: React.ComponentProps<typeof Button>["variant"];
    variant?: CalendarVariant;
    dayComponent?: React.ComponentType<CalendarDayComponentProps>;
    cellComponent?: React.ComponentType<CalendarCellComponentProps>;
    icsData?: CalendarIcsData;
    maxEventsPerDay?: number;
};
type CalendarCardDaysProps = CalendarProps;
declare function Calendar({ className, classNames, showOutsideDays, captionLayout, buttonVariant, variant, dayComponent: DayComponent, cellComponent: CellComponent, defaultMonth, month, icsData, maxEventsPerDay, locale, formatters, components, ...props }: CalendarProps): React.JSX.Element;
declare function CalendarCardDays(props: CalendarCardDaysProps): React.JSX.Element;
declare function CalendarDayButton({ className, children, day, events, maxEventsPerDay, modifiers, locale, "aria-label": dayLabel, ...props }: React.ComponentProps<typeof DayButton> & {
    locale?: Partial<Locale>;
    events?: CalendarEvent[];
    maxEventsPerDay?: number;
}): React.JSX.Element;
declare function CalendarCardDayButton({ className, children, day, events, maxEventsPerDay, modifiers, locale, "aria-label": dayLabel, ...props }: React.ComponentProps<typeof DayButton> & {
    locale?: Partial<Locale>;
    events?: CalendarEvent[];
    maxEventsPerDay?: number;
}): React.JSX.Element;

type CalendarDayButtonProps = React.ComponentProps<typeof CalendarDayButton>;
type CalendarCardDayButtonProps = React.ComponentProps<typeof CalendarCardDayButton>;

export { Calendar, CalendarCardDayButton, type CalendarCardDayButtonProps, CalendarCardDays, type CalendarCardDaysProps, type CalendarCellComponentProps, CalendarDayButton, type CalendarDayButtonProps, type CalendarDayComponentProps, type CalendarEvent, type CalendarIcsComponent, type CalendarIcsData, type CalendarIcsProperty, type CalendarProps, type CalendarVariant };
