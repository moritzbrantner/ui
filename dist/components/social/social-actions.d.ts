import * as React from 'react';
import { Button } from '../stable/button.js';
import 'class-variance-authority';
import '../stable/button-variants.js';
import 'class-variance-authority/types';

type SocialActionButtonProps = Omit<React.ComponentProps<typeof Button>, "aria-pressed"> & {
    count?: number | string;
    label?: string;
    showCount?: boolean;
};
type LikeButtonProps = SocialActionButtonProps & {
    liked?: boolean;
};
type FollowButtonProps = SocialActionButtonProps & {
    following?: boolean;
};
type ShareButtonProps = SocialActionButtonProps & {
    shared?: boolean;
};
type CommentButtonProps = SocialActionButtonProps & {
    commented?: boolean;
};
declare function SocialActionGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function LikeButton({ liked, count, label, showCount, variant, children, className, ...props }: LikeButtonProps): React.JSX.Element;
declare function ShareButton({ shared, count, label, showCount, variant, children, className, ...props }: ShareButtonProps): React.JSX.Element;
declare function CommentButton({ commented, count, label, showCount, variant, children, className, ...props }: CommentButtonProps): React.JSX.Element;
declare function FollowButton({ following, count, label, showCount, variant, children, className, ...props }: FollowButtonProps): React.JSX.Element;

type SocialActionGroupProps = React.ComponentProps<typeof SocialActionGroup>;

export { CommentButton, type CommentButtonProps, FollowButton, type FollowButtonProps, LikeButton, type LikeButtonProps, ShareButton, type ShareButtonProps, type SocialActionButtonProps, SocialActionGroup, type SocialActionGroupProps };
