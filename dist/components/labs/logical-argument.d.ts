import * as React from 'react';

type LogicalArgumentStatus = "valid" | "invalid" | "sound" | "unsound" | "open";
type LogicalArgumentRelation = "supports" | "objects" | "rebuts" | "undercuts";
type LogicalArgumentVariant = "stack" | "map";
type LogicalArgumentStatement = {
    id?: string;
    label?: React.ReactNode;
    text: React.ReactNode;
    note?: React.ReactNode;
};
type LogicalArgumentData = {
    id?: string;
    title?: React.ReactNode;
    description?: React.ReactNode;
    premises: readonly LogicalArgumentStatement[];
    conclusion: LogicalArgumentStatement;
    inferenceRule?: React.ReactNode;
    status?: LogicalArgumentStatus;
    relation?: LogicalArgumentRelation;
    children?: readonly LogicalArgumentData[];
};
type LogicalArgumentProps = React.ComponentProps<"article"> & {
    argument?: LogicalArgumentData;
    depth?: number;
    showStatementLabels?: boolean;
    variant?: LogicalArgumentVariant;
};
type LogicalArgumentStatementProps = React.ComponentProps<"li"> & {
    label?: React.ReactNode;
    note?: React.ReactNode;
};
type LogicalArgumentConclusionProps = React.ComponentProps<"section"> & {
    label?: React.ReactNode;
    note?: React.ReactNode;
};
type LogicalArgumentStatusBadgeProps = React.ComponentProps<"span"> & {
    status: LogicalArgumentStatus;
};
type LogicalArgumentRelationBadgeProps = React.ComponentProps<"span"> & {
    relation: LogicalArgumentRelation;
};
declare function LogicalArgument({ argument, depth, showStatementLabels, variant, className, children, ...props }: LogicalArgumentProps): React.JSX.Element;
declare function LogicalArgumentHeader({ className, ...props }: React.ComponentProps<"header">): React.JSX.Element;
declare function LogicalArgumentTitle({ className, ...props }: React.ComponentProps<"h3">): React.JSX.Element;
declare function LogicalArgumentDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function LogicalArgumentMeta({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function LogicalArgumentBody({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function LogicalArgumentPremiseList({ className, ...props }: React.ComponentProps<"ol">): React.JSX.Element;
declare function LogicalArgumentPremise({ label, note, className, children, ...props }: LogicalArgumentStatementProps): React.JSX.Element;
declare function LogicalArgumentInference({ className, children, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function LogicalArgumentConclusion({ label, note, className, children, ...props }: LogicalArgumentConclusionProps): React.JSX.Element;
declare function LogicalArgumentChildren({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function LogicalArgumentStatementLabel({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function LogicalArgumentStatementText({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function LogicalArgumentStatementNote({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function LogicalArgumentStatusBadge({ status, className, children, ...props }: LogicalArgumentStatusBadgeProps): React.JSX.Element;
declare function LogicalArgumentRelationBadge({ relation, className, children, ...props }: LogicalArgumentRelationBadgeProps): React.JSX.Element;

type LogicalArgumentBodyProps = React.ComponentProps<typeof LogicalArgumentBody>;
type LogicalArgumentChildrenProps = React.ComponentProps<typeof LogicalArgumentChildren>;
type LogicalArgumentDescriptionProps = React.ComponentProps<typeof LogicalArgumentDescription>;
type LogicalArgumentHeaderProps = React.ComponentProps<typeof LogicalArgumentHeader>;
type LogicalArgumentInferenceProps = React.ComponentProps<typeof LogicalArgumentInference>;
type LogicalArgumentMetaProps = React.ComponentProps<typeof LogicalArgumentMeta>;
type LogicalArgumentPremiseProps = React.ComponentProps<typeof LogicalArgumentPremise>;
type LogicalArgumentPremiseListProps = React.ComponentProps<typeof LogicalArgumentPremiseList>;
type LogicalArgumentStatementLabelProps = React.ComponentProps<typeof LogicalArgumentStatementLabel>;
type LogicalArgumentStatementNoteProps = React.ComponentProps<typeof LogicalArgumentStatementNote>;
type LogicalArgumentStatementTextProps = React.ComponentProps<typeof LogicalArgumentStatementText>;
type LogicalArgumentTitleProps = React.ComponentProps<typeof LogicalArgumentTitle>;

export { LogicalArgument, LogicalArgumentBody, type LogicalArgumentBodyProps, LogicalArgumentChildren, type LogicalArgumentChildrenProps, LogicalArgumentConclusion, type LogicalArgumentConclusionProps, type LogicalArgumentData, LogicalArgumentDescription, type LogicalArgumentDescriptionProps, LogicalArgumentHeader, type LogicalArgumentHeaderProps, LogicalArgumentInference, type LogicalArgumentInferenceProps, LogicalArgumentMeta, type LogicalArgumentMetaProps, LogicalArgumentPremise, LogicalArgumentPremiseList, type LogicalArgumentPremiseListProps, type LogicalArgumentPremiseProps, type LogicalArgumentProps, type LogicalArgumentRelation, LogicalArgumentRelationBadge, type LogicalArgumentRelationBadgeProps, type LogicalArgumentStatement, LogicalArgumentStatementLabel, type LogicalArgumentStatementLabelProps, LogicalArgumentStatementNote, type LogicalArgumentStatementNoteProps, type LogicalArgumentStatementProps, LogicalArgumentStatementText, type LogicalArgumentStatementTextProps, type LogicalArgumentStatus, LogicalArgumentStatusBadge, type LogicalArgumentStatusBadgeProps, LogicalArgumentTitle, type LogicalArgumentTitleProps, type LogicalArgumentVariant };
