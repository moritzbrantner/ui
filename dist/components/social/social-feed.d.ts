import * as React from 'react';
import { AvatarProps } from '../stable/avatar.js';
import 'radix-ui';

type SocialPostProps = React.ComponentProps<"article"> & {
    featured?: boolean;
};
type SocialCommentProps = React.ComponentProps<"div"> & {
    align?: "start" | "end";
};
declare function SocialPost({ className, featured, ...props }: SocialPostProps): React.JSX.Element;
declare function SocialPostHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialPostAvatar({ className, size, ...props }: AvatarProps): React.JSX.Element;
declare function SocialPostAuthor({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialPostTitle({ className, ...props }: React.ComponentProps<"h3">): React.JSX.Element;
declare function SocialPostMeta({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialPostAuthorActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialPostBody({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialPostText({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function SocialPostMedia({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialPostFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialPostMetrics({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialCommentList({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialComment({ className, align, ...props }: SocialCommentProps): React.JSX.Element;
declare function SocialCommentAvatar({ className, size, ...props }: AvatarProps): React.JSX.Element;
declare function SocialCommentContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialCommentMeta({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialCommentText({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function SocialCommentActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialComposer({ className, ...props }: React.ComponentProps<"form">): React.JSX.Element;
declare function SocialComposerHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialComposerTextarea({ className, ...props }: React.ComponentProps<"textarea">): React.JSX.Element;
declare function SocialComposerToolbar({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function SocialComposerActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;

type SocialCommentActionsProps = React.ComponentProps<typeof SocialCommentActions>;
type SocialCommentAvatarProps = React.ComponentProps<typeof SocialCommentAvatar>;
type SocialCommentContentProps = React.ComponentProps<typeof SocialCommentContent>;
type SocialCommentListProps = React.ComponentProps<typeof SocialCommentList>;
type SocialCommentMetaProps = React.ComponentProps<typeof SocialCommentMeta>;
type SocialCommentTextProps = React.ComponentProps<typeof SocialCommentText>;
type SocialComposerProps = React.ComponentProps<typeof SocialComposer>;
type SocialComposerActionsProps = React.ComponentProps<typeof SocialComposerActions>;
type SocialComposerHeaderProps = React.ComponentProps<typeof SocialComposerHeader>;
type SocialComposerTextareaProps = React.ComponentProps<typeof SocialComposerTextarea>;
type SocialComposerToolbarProps = React.ComponentProps<typeof SocialComposerToolbar>;
type SocialPostAuthorProps = React.ComponentProps<typeof SocialPostAuthor>;
type SocialPostAuthorActionsProps = React.ComponentProps<typeof SocialPostAuthorActions>;
type SocialPostAvatarProps = React.ComponentProps<typeof SocialPostAvatar>;
type SocialPostBodyProps = React.ComponentProps<typeof SocialPostBody>;
type SocialPostFooterProps = React.ComponentProps<typeof SocialPostFooter>;
type SocialPostHeaderProps = React.ComponentProps<typeof SocialPostHeader>;
type SocialPostMediaProps = React.ComponentProps<typeof SocialPostMedia>;
type SocialPostMetaProps = React.ComponentProps<typeof SocialPostMeta>;
type SocialPostMetricsProps = React.ComponentProps<typeof SocialPostMetrics>;
type SocialPostTextProps = React.ComponentProps<typeof SocialPostText>;
type SocialPostTitleProps = React.ComponentProps<typeof SocialPostTitle>;

export { SocialComment, SocialCommentActions, type SocialCommentActionsProps, SocialCommentAvatar, type SocialCommentAvatarProps, SocialCommentContent, type SocialCommentContentProps, SocialCommentList, type SocialCommentListProps, SocialCommentMeta, type SocialCommentMetaProps, type SocialCommentProps, SocialCommentText, type SocialCommentTextProps, SocialComposer, SocialComposerActions, type SocialComposerActionsProps, SocialComposerHeader, type SocialComposerHeaderProps, type SocialComposerProps, SocialComposerTextarea, type SocialComposerTextareaProps, SocialComposerToolbar, type SocialComposerToolbarProps, SocialPost, SocialPostAuthor, SocialPostAuthorActions, type SocialPostAuthorActionsProps, type SocialPostAuthorProps, SocialPostAvatar, type SocialPostAvatarProps, SocialPostBody, type SocialPostBodyProps, SocialPostFooter, type SocialPostFooterProps, SocialPostHeader, type SocialPostHeaderProps, SocialPostMedia, type SocialPostMediaProps, SocialPostMeta, type SocialPostMetaProps, SocialPostMetrics, type SocialPostMetricsProps, type SocialPostProps, SocialPostText, type SocialPostTextProps, SocialPostTitle, type SocialPostTitleProps };
