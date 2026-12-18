import * as React from 'react';

declare function DescriptionList({ className, ...props }: React.ComponentProps<"dl">): React.JSX.Element;
declare function DescriptionListItem({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DescriptionListTerm({ className, ...props }: React.ComponentProps<"dt">): React.JSX.Element;
declare function DescriptionListDetail({ className, ...props }: React.ComponentProps<"dd">): React.JSX.Element;

type DescriptionListProps = React.ComponentProps<typeof DescriptionList>;
type DescriptionListDetailProps = React.ComponentProps<typeof DescriptionListDetail>;
type DescriptionListItemProps = React.ComponentProps<typeof DescriptionListItem>;
type DescriptionListTermProps = React.ComponentProps<typeof DescriptionListTerm>;

export { DescriptionList, DescriptionListDetail, type DescriptionListDetailProps, DescriptionListItem, type DescriptionListItemProps, type DescriptionListProps, DescriptionListTerm, type DescriptionListTermProps };
