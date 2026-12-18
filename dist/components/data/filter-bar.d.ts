import * as React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../stable/popover.js';
import { SearchField } from './search-field.js';
import 'radix-ui';
import '../stable/input.js';

type FilterPrimitiveValue = string | number | boolean | Date | null | undefined;
type FilterOption = {
    value: string;
    label: React.ReactNode;
    count?: number;
    disabled?: boolean;
    description?: React.ReactNode;
};
type TextFilterValue = {
    kind: "text";
    value?: string;
    values?: string[];
};
type NumberFilterValue = {
    kind: "number";
    min?: string;
    max?: string;
};
type DateRangeFilterValue = {
    kind: "date";
    from?: string;
    to?: string;
};
type BooleanFilterValue = {
    kind: "boolean";
    value?: "true" | "false";
};
type EnumFilterValue = {
    kind: "enum";
    values?: string[];
};
type TagFilterValue = {
    kind: "tags";
    values?: string[];
};
type FilterValue = string | TextFilterValue | NumberFilterValue | DateRangeFilterValue | BooleanFilterValue | EnumFilterValue | TagFilterValue;
type FilterControlPresentation = "popover" | "inline";
type BaseFilterControlProps<TValue> = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
    id?: string;
    label: React.ReactNode;
    description?: React.ReactNode;
    value?: TValue;
    onValueChange?: (value: TValue | undefined) => void;
    onClear?: () => void;
    disabled?: boolean;
    placeholder?: string;
    summary?: React.ReactNode;
    clearLabel?: string;
    applyLabel?: string;
    presentation?: FilterControlPresentation;
};
type TextFilterControlProps = BaseFilterControlProps<TextFilterValue> & {
    options?: FilterOption[];
};
type NumberFilterControlProps = BaseFilterControlProps<NumberFilterValue> & {
    minPlaceholder?: string;
    maxPlaceholder?: string;
};
type DateRangeFilterControlProps = BaseFilterControlProps<DateRangeFilterValue>;
type BooleanFilterControlProps = BaseFilterControlProps<BooleanFilterValue> & {
    trueLabel?: React.ReactNode;
    falseLabel?: React.ReactNode;
    allLabel?: React.ReactNode;
};
type EnumFilterControlProps = BaseFilterControlProps<EnumFilterValue> & {
    options: FilterOption[];
};
type TagFilterControlProps = BaseFilterControlProps<TagFilterValue> & {
    inputLabel?: string;
    addLabel?: string;
};
type FilterBarFilter = {
    id: string;
    label: React.ReactNode;
    value?: React.ReactNode;
    description?: React.ReactNode;
    disabled?: boolean;
};
type FilterBarProps = React.ComponentProps<"div"> & {
    searchValue?: string;
    onSearchChange?: (value: string) => void;
    searchPlaceholder?: string;
    filters?: FilterBarFilter[];
    onClearFilter?: (id: string) => void;
    onClearAll?: () => void;
    actions?: React.ReactNode;
    children?: React.ReactNode;
};
type FilterChipProps = React.ComponentProps<"button"> & {
    filter: FilterBarFilter;
    onClear?: (id: string) => void;
};
declare function FilterBar({ searchValue, onSearchChange, searchPlaceholder, filters, onClearFilter, onClearAll, actions, children, className, ...props }: FilterBarProps): React.JSX.Element;
declare function FilterBarContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function FilterBarSearch(props: React.ComponentProps<typeof SearchField>): React.JSX.Element;
declare function FilterBarActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function FilterBarControls({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function FilterChipGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function FilterChip({ filter, onClear, className, disabled, ...props }: FilterChipProps): React.JSX.Element;
declare function FilterPopover(props: React.ComponentProps<typeof Popover>): React.JSX.Element;
declare function FilterPopoverTrigger(props: React.ComponentProps<typeof PopoverTrigger>): React.JSX.Element;
declare function FilterPopoverContent({ className, align, ...props }: React.ComponentProps<typeof PopoverContent>): React.JSX.Element;
declare function FilterControl({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function FilterControlHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function FilterControlTitle({ className, ...props }: React.ComponentProps<"h2">): React.JSX.Element;
declare function FilterControlDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function FilterControlFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function TextFilterControl({ label, description, value, onValueChange, onClear, disabled, placeholder, summary, clearLabel, presentation, options, className, ...props }: TextFilterControlProps): React.JSX.Element;
declare function NumberFilterControl({ label, description, value, onValueChange, onClear, disabled, summary, clearLabel, presentation, minPlaceholder, maxPlaceholder, className, ...props }: NumberFilterControlProps): React.JSX.Element;
declare function DateRangeFilterControl({ label, description, value, onValueChange, onClear, disabled, summary, clearLabel, presentation, className, ...props }: DateRangeFilterControlProps): React.JSX.Element;
declare function BooleanFilterControl({ label, description, value, onValueChange, onClear, disabled, summary, clearLabel, presentation, allLabel, trueLabel, falseLabel, className, ...props }: BooleanFilterControlProps): React.JSX.Element;
declare function EnumFilterControl({ label, description, value, onValueChange, onClear, disabled, summary, clearLabel, presentation, options, className, ...props }: EnumFilterControlProps): React.JSX.Element;
declare function TagFilterControl({ label, description, value, onValueChange, onClear, disabled, placeholder, summary, clearLabel, presentation, inputLabel, addLabel, className, ...props }: TagFilterControlProps): React.JSX.Element;
declare function isEmptyFilterValue(value: unknown): boolean;
declare function normalizeFilterText(value: unknown): string;
declare function coerceFilterNumber(value: unknown): number | undefined;
declare function coerceFilterBoolean(value: unknown): boolean | undefined;
declare function coerceFilterDateTimestamp(value: unknown, endOfDay?: boolean): number | undefined;
declare function getFilterValueSummary(value: FilterValue, options?: FilterOption[]): string;

type FilterBarActionsProps = React.ComponentProps<typeof FilterBarActions>;
type FilterBarContentProps = React.ComponentProps<typeof FilterBarContent>;
type FilterBarControlsProps = React.ComponentProps<typeof FilterBarControls>;
type FilterBarSearchProps = React.ComponentProps<typeof FilterBarSearch>;
type FilterChipGroupProps = React.ComponentProps<typeof FilterChipGroup>;
type FilterControlProps = React.ComponentProps<typeof FilterControl>;
type FilterControlDescriptionProps = React.ComponentProps<typeof FilterControlDescription>;
type FilterControlFooterProps = React.ComponentProps<typeof FilterControlFooter>;
type FilterControlHeaderProps = React.ComponentProps<typeof FilterControlHeader>;
type FilterControlTitleProps = React.ComponentProps<typeof FilterControlTitle>;
type FilterPopoverProps = React.ComponentProps<typeof FilterPopover>;
type FilterPopoverContentProps = React.ComponentProps<typeof FilterPopoverContent>;
type FilterPopoverTriggerProps = React.ComponentProps<typeof FilterPopoverTrigger>;

export { type BaseFilterControlProps, BooleanFilterControl, type BooleanFilterControlProps, type BooleanFilterValue, DateRangeFilterControl, type DateRangeFilterControlProps, type DateRangeFilterValue, EnumFilterControl, type EnumFilterControlProps, type EnumFilterValue, FilterBar, FilterBarActions, type FilterBarActionsProps, FilterBarContent, type FilterBarContentProps, FilterBarControls, type FilterBarControlsProps, type FilterBarFilter, type FilterBarProps, FilterBarSearch, type FilterBarSearchProps, FilterChip, FilterChipGroup, type FilterChipGroupProps, type FilterChipProps, FilterControl, FilterControlDescription, type FilterControlDescriptionProps, FilterControlFooter, type FilterControlFooterProps, FilterControlHeader, type FilterControlHeaderProps, type FilterControlProps, FilterControlTitle, type FilterControlTitleProps, type FilterOption, FilterPopover, FilterPopoverContent, type FilterPopoverContentProps, type FilterPopoverProps, FilterPopoverTrigger, type FilterPopoverTriggerProps, type FilterPrimitiveValue, type FilterValue, NumberFilterControl, type NumberFilterControlProps, type NumberFilterValue, TagFilterControl, type TagFilterControlProps, type TagFilterValue, TextFilterControl, type TextFilterControlProps, type TextFilterValue, coerceFilterBoolean, coerceFilterDateTimestamp, coerceFilterNumber, getFilterValueSummary, isEmptyFilterValue, normalizeFilterText };
