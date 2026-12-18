import * as React from 'react';
import { Button } from '../stable/button.js';
import { Textarea } from '../stable/textarea.js';
import 'class-variance-authority';
import '../stable/button-variants.js';
import 'class-variance-authority/types';

declare function Chat({ className, ...props }: React.ComponentProps<"section">): React.JSX.Element;
declare function ChatHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ChatTitle({ className, ...props }: React.ComponentProps<"h2">): React.JSX.Element;
declare function ChatDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function ChatActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ChatThread({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
type ChatMessageProps = React.ComponentProps<"article"> & {
    align?: "start" | "end" | "center";
};
declare function ChatMessage({ align, className, ...props }: ChatMessageProps): React.JSX.Element;
declare function ChatMessageAvatar({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ChatMessageContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ChatMessageMeta({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ChatBubble({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ChatComposer({ className, ...props }: React.ComponentProps<"form">): React.JSX.Element;
/**
 * Textarea input for the chat composer.
 *
 * Keyboard submit behavior (Enter to send, Shift+Enter for newline) is not
 * handled here — wire it up in the consuming component via `onKeyDown`.
 *
 * @example
 * <ChatComposerInput
 *   onKeyDown={(e) => {
 *     if (e.key === 'Enter' && !e.shiftKey) {
 *       e.preventDefault();
 *       handleSubmit();
 *     }
 *   }}
 * />
 */
declare function ChatComposerInput({ className, rows, ...props }: React.ComponentProps<typeof Textarea>): React.JSX.Element;
declare function ChatComposerActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function ChatSendButton({ children, ...props }: React.ComponentProps<typeof Button>): React.JSX.Element;

type ChatProps = React.ComponentProps<typeof Chat>;
type ChatActionsProps = React.ComponentProps<typeof ChatActions>;
type ChatBubbleProps = React.ComponentProps<typeof ChatBubble>;
type ChatComposerProps = React.ComponentProps<typeof ChatComposer>;
type ChatComposerActionsProps = React.ComponentProps<typeof ChatComposerActions>;
type ChatComposerInputProps = React.ComponentProps<typeof ChatComposerInput>;
type ChatDescriptionProps = React.ComponentProps<typeof ChatDescription>;
type ChatHeaderProps = React.ComponentProps<typeof ChatHeader>;
type ChatMessageAvatarProps = React.ComponentProps<typeof ChatMessageAvatar>;
type ChatMessageContentProps = React.ComponentProps<typeof ChatMessageContent>;
type ChatMessageMetaProps = React.ComponentProps<typeof ChatMessageMeta>;
type ChatSendButtonProps = React.ComponentProps<typeof ChatSendButton>;
type ChatThreadProps = React.ComponentProps<typeof ChatThread>;
type ChatTitleProps = React.ComponentProps<typeof ChatTitle>;

export { Chat, ChatActions, type ChatActionsProps, ChatBubble, type ChatBubbleProps, ChatComposer, ChatComposerActions, type ChatComposerActionsProps, ChatComposerInput, type ChatComposerInputProps, type ChatComposerProps, ChatDescription, type ChatDescriptionProps, ChatHeader, type ChatHeaderProps, ChatMessage, ChatMessageAvatar, type ChatMessageAvatarProps, ChatMessageContent, type ChatMessageContentProps, ChatMessageMeta, type ChatMessageMetaProps, type ChatMessageProps, type ChatProps, ChatSendButton, type ChatSendButtonProps, ChatThread, type ChatThreadProps, ChatTitle, type ChatTitleProps };
