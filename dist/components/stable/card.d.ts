import * as React from 'react';

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
declare function Card({ className, size, ...props }: React.ComponentProps<"div"> & {
    size?: "default" | "sm";
}): React.JSX.Element;
declare function CardHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CardTitle({ className, level, ...props }: React.ComponentProps<"h3"> & {
    level?: HeadingLevel;
}): React.JSX.Element;
declare function CardDescription({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CardAction({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CardContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CardFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;

type CardProps = React.ComponentProps<typeof Card>;
type CardHeaderProps = React.ComponentProps<typeof CardHeader>;
type CardFooterProps = React.ComponentProps<typeof CardFooter>;
type CardTitleProps = React.ComponentProps<typeof CardTitle>;
type CardActionProps = React.ComponentProps<typeof CardAction>;
type CardDescriptionProps = React.ComponentProps<typeof CardDescription>;
type CardContentProps = React.ComponentProps<typeof CardContent>;

export { Card, CardAction, type CardActionProps, CardContent, type CardContentProps, CardDescription, type CardDescriptionProps, CardFooter, type CardFooterProps, CardHeader, type CardHeaderProps, type CardProps, CardTitle, type CardTitleProps };
