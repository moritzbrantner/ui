import * as React from 'react';

type StepperOrientation = "horizontal" | "vertical";
type StepperStatus = "complete" | "current" | "incomplete" | "error";
type StepperProps = React.ComponentProps<"ol"> & {
    orientation?: StepperOrientation;
};
declare function Stepper({ className, orientation, ...props }: StepperProps): React.JSX.Element;
type StepperItemProps = React.ComponentProps<"li"> & {
    status?: StepperStatus;
};
declare function StepperItem({ className, status, ...props }: StepperItemProps): React.JSX.Element;
declare function StepperIndicator({ className, children, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function StepperContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function StepperTitle({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function StepperDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function StepperConnector({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;

type StepperIndicatorProps = React.ComponentProps<typeof StepperIndicator>;
type StepperContentProps = React.ComponentProps<typeof StepperContent>;
type StepperTitleProps = React.ComponentProps<typeof StepperTitle>;
type StepperDescriptionProps = React.ComponentProps<typeof StepperDescription>;
type StepperConnectorProps = React.ComponentProps<typeof StepperConnector>;

export { Stepper, StepperConnector, type StepperConnectorProps, StepperContent, type StepperContentProps, StepperDescription, type StepperDescriptionProps, StepperIndicator, type StepperIndicatorProps, StepperItem, type StepperItemProps, type StepperOrientation, type StepperProps, type StepperStatus, StepperTitle, type StepperTitleProps };
