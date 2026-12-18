import * as React from 'react';

declare function CodeBlock({ className, ...props }: React.ComponentProps<"figure">): React.JSX.Element;
declare function CodeBlockHeader({ className, ...props }: React.ComponentProps<"figcaption">): React.JSX.Element;
declare function CodeBlockTitle({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CodeBlockActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CodeBlockContent({ className, ...props }: React.ComponentProps<"pre">): React.JSX.Element;
declare function CodeBlockCode({ className, ...props }: React.ComponentProps<"code">): React.JSX.Element;

type CodeBlockProps = React.ComponentProps<typeof CodeBlock>;
type CodeBlockActionsProps = React.ComponentProps<typeof CodeBlockActions>;
type CodeBlockCodeProps = React.ComponentProps<typeof CodeBlockCode>;
type CodeBlockContentProps = React.ComponentProps<typeof CodeBlockContent>;
type CodeBlockHeaderProps = React.ComponentProps<typeof CodeBlockHeader>;
type CodeBlockTitleProps = React.ComponentProps<typeof CodeBlockTitle>;

export { CodeBlock, CodeBlockActions, type CodeBlockActionsProps, CodeBlockCode, type CodeBlockCodeProps, CodeBlockContent, type CodeBlockContentProps, CodeBlockHeader, type CodeBlockHeaderProps, type CodeBlockProps, CodeBlockTitle, type CodeBlockTitleProps };
