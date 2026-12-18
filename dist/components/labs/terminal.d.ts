import * as React from 'react';

type TerminalLineVariant = "default" | "muted" | "success" | "warning" | "error" | "info";
declare function Terminal({ className, ...props }: React.ComponentProps<"figure">): React.JSX.Element;
declare function TerminalHeader({ className, ...props }: React.ComponentProps<"figcaption">): React.JSX.Element;
declare function TerminalControls({ className, children, "aria-hidden": ariaHidden, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function TerminalTitle({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function TerminalActions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function TerminalContent({ className, ...props }: React.ComponentProps<"pre">): React.JSX.Element;
declare function TerminalLine({ className, variant, wrap, ...props }: React.ComponentProps<"span"> & {
    variant?: TerminalLineVariant;
    wrap?: boolean;
}): React.JSX.Element;
declare function TerminalPrompt({ className, children, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function TerminalCommand({ className, ...props }: React.ComponentProps<"code">): React.JSX.Element;
declare function TerminalOutput({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function TerminalCursor({ className, children, "aria-hidden": ariaHidden, ...props }: React.ComponentProps<"span">): React.JSX.Element;

type TerminalProps = React.ComponentProps<typeof Terminal>;
type TerminalActionsProps = React.ComponentProps<typeof TerminalActions>;
type TerminalCommandProps = React.ComponentProps<typeof TerminalCommand>;
type TerminalContentProps = React.ComponentProps<typeof TerminalContent>;
type TerminalControlsProps = React.ComponentProps<typeof TerminalControls>;
type TerminalCursorProps = React.ComponentProps<typeof TerminalCursor>;
type TerminalHeaderProps = React.ComponentProps<typeof TerminalHeader>;
type TerminalLineProps = React.ComponentProps<typeof TerminalLine>;
type TerminalOutputProps = React.ComponentProps<typeof TerminalOutput>;
type TerminalPromptProps = React.ComponentProps<typeof TerminalPrompt>;
type TerminalTitleProps = React.ComponentProps<typeof TerminalTitle>;

export { Terminal, TerminalActions, type TerminalActionsProps, TerminalCommand, type TerminalCommandProps, TerminalContent, type TerminalContentProps, TerminalControls, type TerminalControlsProps, TerminalCursor, type TerminalCursorProps, TerminalHeader, type TerminalHeaderProps, TerminalLine, type TerminalLineProps, type TerminalLineVariant, TerminalOutput, type TerminalOutputProps, TerminalPrompt, type TerminalPromptProps, type TerminalProps, TerminalTitle, type TerminalTitleProps };
