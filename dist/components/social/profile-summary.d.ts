import * as React from 'react';
import { Avatar } from '../stable/avatar.js';
import 'radix-ui';

type ProfileSummaryOrientation = "horizontal" | "vertical";
type ProfileSummaryProps = React.ComponentProps<"article"> & {
    orientation?: ProfileSummaryOrientation;
};
type ProfileSummaryAvatarProps = React.ComponentProps<typeof Avatar> & {
    imageUrl?: string | null;
    initials?: string;
    name?: string;
    online?: boolean;
    children?: React.ReactNode;
};
declare function ProfileSummary({ className, orientation, ...props }: ProfileSummaryProps): React.JSX.Element;
declare function ProfileSummaryAvatar({ imageUrl, initials, name, online, children, className, size, ...props }: ProfileSummaryAvatarProps): React.JSX.Element;
declare function ProfileSummaryContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ProfileSummaryHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ProfileSummaryTitle({ className, ...props }: React.ComponentProps<"h3">): React.JSX.Element;
declare function ProfileSummarySubtitle({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function ProfileSummaryDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function ProfileSummaryMeta({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ProfileSummaryStats({ className, ...props }: React.ComponentProps<"dl">): React.JSX.Element;
declare function ProfileSummaryStat({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ProfileSummaryStatLabel({ className, ...props }: React.ComponentProps<"dt">): React.JSX.Element;
declare function ProfileSummaryStatValue({ className, ...props }: React.ComponentProps<"dd">): React.JSX.Element;
declare function ProfileSummaryActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;

type ProfileSummaryActionsProps = React.ComponentProps<typeof ProfileSummaryActions>;
type ProfileSummaryContentProps = React.ComponentProps<typeof ProfileSummaryContent>;
type ProfileSummaryDescriptionProps = React.ComponentProps<typeof ProfileSummaryDescription>;
type ProfileSummaryHeaderProps = React.ComponentProps<typeof ProfileSummaryHeader>;
type ProfileSummaryMetaProps = React.ComponentProps<typeof ProfileSummaryMeta>;
type ProfileSummaryStatProps = React.ComponentProps<typeof ProfileSummaryStat>;
type ProfileSummaryStatLabelProps = React.ComponentProps<typeof ProfileSummaryStatLabel>;
type ProfileSummaryStatValueProps = React.ComponentProps<typeof ProfileSummaryStatValue>;
type ProfileSummaryStatsProps = React.ComponentProps<typeof ProfileSummaryStats>;
type ProfileSummarySubtitleProps = React.ComponentProps<typeof ProfileSummarySubtitle>;
type ProfileSummaryTitleProps = React.ComponentProps<typeof ProfileSummaryTitle>;

export { ProfileSummary, ProfileSummaryActions, type ProfileSummaryActionsProps, ProfileSummaryAvatar, type ProfileSummaryAvatarProps, ProfileSummaryContent, type ProfileSummaryContentProps, ProfileSummaryDescription, type ProfileSummaryDescriptionProps, ProfileSummaryHeader, type ProfileSummaryHeaderProps, ProfileSummaryMeta, type ProfileSummaryMetaProps, type ProfileSummaryOrientation, type ProfileSummaryProps, ProfileSummaryStat, ProfileSummaryStatLabel, type ProfileSummaryStatLabelProps, type ProfileSummaryStatProps, ProfileSummaryStatValue, type ProfileSummaryStatValueProps, ProfileSummaryStats, type ProfileSummaryStatsProps, ProfileSummarySubtitle, type ProfileSummarySubtitleProps, ProfileSummaryTitle, type ProfileSummaryTitleProps };
