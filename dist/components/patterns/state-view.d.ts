import * as React from 'react';

type StateViewVariant = "empty" | "loading" | "error" | "offline" | "success";
type StateViewSize = "sm" | "default" | "lg";
type StateViewProps = React.ComponentProps<"div"> & {
    variant?: StateViewVariant;
    size?: StateViewSize;
};
type LoadingStateProps = StateViewProps & {
    label?: React.ReactNode;
};
declare function StateView({ className, variant, size, role, ...props }: StateViewProps): React.JSX.Element;
declare function StateViewMedia({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function StateViewTitle({ className, ...props }: React.ComponentProps<"h2">): React.JSX.Element;
declare function StateViewDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function StateViewActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function EmptyState({ children, ...props }: StateViewProps): React.JSX.Element;
declare function LoadingState({ children, label, ...props }: LoadingStateProps): React.JSX.Element;
declare function ErrorState({ children, ...props }: StateViewProps): React.JSX.Element;
declare function OfflineState({ children, ...props }: StateViewProps): React.JSX.Element;
declare function SuccessState({ children, ...props }: StateViewProps): React.JSX.Element;

type EmptyStateProps = React.ComponentProps<typeof EmptyState>;
type ErrorStateProps = React.ComponentProps<typeof ErrorState>;
type OfflineStateProps = React.ComponentProps<typeof OfflineState>;
type StateViewActionsProps = React.ComponentProps<typeof StateViewActions>;
type StateViewDescriptionProps = React.ComponentProps<typeof StateViewDescription>;
type StateViewMediaProps = React.ComponentProps<typeof StateViewMedia>;
type StateViewTitleProps = React.ComponentProps<typeof StateViewTitle>;
type SuccessStateProps = React.ComponentProps<typeof SuccessState>;

export { EmptyState, type EmptyStateProps, ErrorState, type ErrorStateProps, LoadingState, type LoadingStateProps, OfflineState, type OfflineStateProps, StateView, StateViewActions, type StateViewActionsProps, StateViewDescription, type StateViewDescriptionProps, StateViewMedia, type StateViewMediaProps, type StateViewProps, type StateViewSize, StateViewTitle, type StateViewTitleProps, type StateViewVariant, SuccessState, type SuccessStateProps };
