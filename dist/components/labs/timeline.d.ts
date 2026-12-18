import * as React from 'react';

declare function Timeline({ className, ...props }: React.ComponentProps<"ol">): React.JSX.Element;
declare function TimelineItem({ className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
declare function TimelineIndicator({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function TimelineConnector({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function TimelineContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function TimelineTitle({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function TimelineDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function TimelineTime({ className, ...props }: React.ComponentProps<"time">): React.JSX.Element;

type TimelineProps = React.ComponentProps<typeof Timeline>;
type TimelineConnectorProps = React.ComponentProps<typeof TimelineConnector>;
type TimelineContentProps = React.ComponentProps<typeof TimelineContent>;
type TimelineDescriptionProps = React.ComponentProps<typeof TimelineDescription>;
type TimelineIndicatorProps = React.ComponentProps<typeof TimelineIndicator>;
type TimelineItemProps = React.ComponentProps<typeof TimelineItem>;
type TimelineTimeProps = React.ComponentProps<typeof TimelineTime>;
type TimelineTitleProps = React.ComponentProps<typeof TimelineTitle>;

export { Timeline, TimelineConnector, type TimelineConnectorProps, TimelineContent, type TimelineContentProps, TimelineDescription, type TimelineDescriptionProps, TimelineIndicator, type TimelineIndicatorProps, TimelineItem, type TimelineItemProps, type TimelineProps, TimelineTime, type TimelineTimeProps, TimelineTitle, type TimelineTitleProps };
