import * as React from 'react';

declare function FormSection({ className, ...props }: React.ComponentProps<"section">): React.JSX.Element;
declare function FormSectionHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function FormSectionTitle({ className, ...props }: React.ComponentProps<"h2">): React.JSX.Element;
declare function FormSectionDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function Fieldset({ className, ...props }: React.ComponentProps<"fieldset">): React.JSX.Element;
declare function FieldGrid({ className, columns, ...props }: React.ComponentProps<"div"> & {
    columns?: "one" | "two" | "three";
}): React.JSX.Element;
declare function FieldRow({ className, align, ...props }: React.ComponentProps<"div"> & {
    align?: "start" | "center" | "end";
}): React.JSX.Element;
declare function FormActions({ className, align, sticky, ...props }: React.ComponentProps<"div"> & {
    align?: "start" | "end" | "between";
    sticky?: boolean;
}): React.JSX.Element;
declare function ValidationSummary({ className, title, errors, children, ...props }: React.ComponentProps<"div"> & {
    title?: React.ReactNode;
    errors?: readonly React.ReactNode[];
}): React.JSX.Element | null;

type FieldGridProps = React.ComponentProps<typeof FieldGrid>;
type FieldRowProps = React.ComponentProps<typeof FieldRow>;
type FieldsetProps = React.ComponentProps<typeof Fieldset>;
type FormActionsProps = React.ComponentProps<typeof FormActions>;
type FormSectionProps = React.ComponentProps<typeof FormSection>;
type FormSectionDescriptionProps = React.ComponentProps<typeof FormSectionDescription>;
type FormSectionHeaderProps = React.ComponentProps<typeof FormSectionHeader>;
type FormSectionTitleProps = React.ComponentProps<typeof FormSectionTitle>;
type ValidationSummaryProps = React.ComponentProps<typeof ValidationSummary>;

export { FieldGrid, type FieldGridProps, FieldRow, type FieldRowProps, Fieldset, type FieldsetProps, FormActions, type FormActionsProps, FormSection, FormSectionDescription, type FormSectionDescriptionProps, FormSectionHeader, type FormSectionHeaderProps, type FormSectionProps, FormSectionTitle, type FormSectionTitleProps, ValidationSummary, type ValidationSummaryProps };
