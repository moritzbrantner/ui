import * as React from 'react';

declare function ActivityFeed({ className, ...props }: React.ComponentProps<"ol">): React.JSX.Element;
declare function ActivityItem({ className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
declare function ActivityActor({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function ActivityContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
type ActivityMetaProps = React.ComponentProps<"div"> & {
    dateTime?: string;
    timestamp?: React.ReactNode;
};
declare function ActivityMeta({ dateTime, timestamp, className, children, ...props }: ActivityMetaProps): React.JSX.Element;
declare function ActivityGroup({ className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
declare function ActivityEmpty({ className, ...props }: React.ComponentProps<"li">): React.JSX.Element;

type ActivityActorProps = React.ComponentProps<typeof ActivityActor>;
type ActivityContentProps = React.ComponentProps<typeof ActivityContent>;
type ActivityEmptyProps = React.ComponentProps<typeof ActivityEmpty>;
type ActivityFeedProps = React.ComponentProps<typeof ActivityFeed>;
type ActivityGroupProps = React.ComponentProps<typeof ActivityGroup>;
type ActivityItemProps = React.ComponentProps<typeof ActivityItem>;

export { ActivityActor, type ActivityActorProps, ActivityContent, type ActivityContentProps, ActivityEmpty, type ActivityEmptyProps, ActivityFeed, type ActivityFeedProps, ActivityGroup, type ActivityGroupProps, ActivityItem, type ActivityItemProps, ActivityMeta, type ActivityMetaProps };
