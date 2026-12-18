import * as React from 'react';

type SourcePassageProps = React.ComponentPropsWithoutRef<"article">;
type SourcePassageHeaderProps = React.ComponentPropsWithoutRef<"header">;
type SourcePassageTitleProps = React.ComponentPropsWithoutRef<"h2">;
type SourcePassageLocatorProps = React.ComponentPropsWithoutRef<"span">;
type SourcePassageColumnsProps = React.ComponentPropsWithoutRef<"div">;
type SourcePassageTextProps = Omit<React.ComponentPropsWithoutRef<"section">, "title"> & {
    label: React.ReactNode;
    language?: React.ReactNode;
};
type SourcePassageHighlightProps = React.ComponentPropsWithoutRef<"mark">;
declare function SourcePassage({ className, ...props }: SourcePassageProps): React.JSX.Element;
declare function SourcePassageHeader({ className, ...props }: SourcePassageHeaderProps): React.JSX.Element;
declare function SourcePassageTitle({ className, ...props }: SourcePassageTitleProps): React.JSX.Element;
declare function SourcePassageLocator({ className, ...props }: SourcePassageLocatorProps): React.JSX.Element;
declare function SourcePassageColumns({ className, ...props }: SourcePassageColumnsProps): React.JSX.Element;
declare function SourcePassageText({ label, language, className, children, ...props }: SourcePassageTextProps): React.JSX.Element;
declare function SourcePassageHighlight({ className, ...props }: SourcePassageHighlightProps): React.JSX.Element;

export { SourcePassage, SourcePassageColumns, type SourcePassageColumnsProps, SourcePassageHeader, type SourcePassageHeaderProps, SourcePassageHighlight, type SourcePassageHighlightProps, SourcePassageLocator, type SourcePassageLocatorProps, type SourcePassageProps, SourcePassageText, type SourcePassageTextProps, SourcePassageTitle, type SourcePassageTitleProps };
