import * as React from 'react';
import { DateRange } from 'react-day-picker';
import { Button } from './button.js';
import { Calendar } from './calendar.js';
import { PopoverContent } from './popover.js';
import 'class-variance-authority';
import './button-variants.js';
import 'class-variance-authority/types';
import 'radix-ui';

type DataAttributes = Record<`data-${string}`, string | number | boolean | undefined>;
type SharedDatePickerProps = {
    className?: string;
    placeholder?: React.ReactNode;
    formatString?: string;
    align?: React.ComponentProps<typeof PopoverContent>["align"];
    disabled?: boolean;
    triggerProps?: Omit<React.ComponentProps<typeof Button>, "children"> & DataAttributes;
    contentProps?: React.ComponentProps<typeof PopoverContent> & DataAttributes;
};
type DatePickerProps = SharedDatePickerProps & Omit<React.ComponentProps<typeof Calendar>, "mode" | "selected" | "onSelect" | "disabled"> & {
    value?: Date;
    defaultValue?: Date;
    onChange?: (value: Date | undefined) => void;
};
type DateRangePickerProps = SharedDatePickerProps & Omit<React.ComponentProps<typeof Calendar>, "mode" | "selected" | "onSelect" | "numberOfMonths" | "disabled"> & {
    value?: DateRange;
    defaultValue?: DateRange;
    numberOfMonths?: React.ComponentProps<typeof Calendar>["numberOfMonths"];
    onChange?: (value: DateRange | undefined) => void;
};
declare function DatePicker({ value, defaultValue, onChange, className, placeholder, formatString, align, disabled, triggerProps, contentProps, ...calendarProps }: DatePickerProps): React.JSX.Element;
declare function DateRangePicker({ value, defaultValue, onChange, className, placeholder, formatString, align, disabled, triggerProps, contentProps, numberOfMonths, ...calendarProps }: DateRangePickerProps): React.JSX.Element;

export { DatePicker, type DatePickerProps, DateRangePicker, type DateRangePickerProps };
