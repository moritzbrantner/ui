import * as React from 'react';

type CitationStatus = "cited" | "supporting" | "disputed" | "missing";
type CitationKind = "text" | "audio" | "youtube" | "pdf" | "web";
type CitationTextPartType = "text" | "hidden" | "added" | "highlight";
type CitationTextPart = {
    type?: CitationTextPartType;
    text: React.ReactNode;
    marker?: React.ReactNode;
};
type CitationContextSource = CitationTextContextSource | CitationAudioContextSource | CitationYouTubeContextSource | CitationPdfContextSource;
type CitationTextContextSource = {
    type: "text";
    text: React.ReactNode;
    citedText?: React.ReactNode;
    parts?: readonly CitationTextPart[];
    startText?: string;
    endText?: string;
    label?: React.ReactNode;
};
type CitationAudioContextSource = {
    type: "audio";
    src: string;
    title?: React.ReactNode;
    startTime?: number;
    endTime?: number;
    transcript?: React.ReactNode;
};
type CitationYouTubeContextSource = {
    type: "youtube";
    videoId?: string;
    url?: string;
    title?: React.ReactNode;
    startTime?: number;
};
type CitationPdfContextSource = {
    type: "pdf";
    src: string;
    title?: React.ReactNode;
    page?: number;
    search?: string;
};
type CitationData = {
    id?: string;
    label?: React.ReactNode;
    kind?: CitationKind;
    title: React.ReactNode;
    authors?: readonly React.ReactNode[];
    source?: React.ReactNode;
    publisher?: React.ReactNode;
    issued?: React.ReactNode;
    accessed?: React.ReactNode;
    locator?: React.ReactNode;
    url?: string;
    excerpt?: React.ReactNode;
    context?: React.ReactNode;
    contextSource?: CitationContextSource;
    citedText?: React.ReactNode;
    fullText?: React.ReactNode;
    textParts?: readonly CitationTextPart[];
    contextStartText?: string;
    contextEndText?: string;
    note?: React.ReactNode;
    status?: CitationStatus;
};
type CitationListProps = React.ComponentProps<"ol"> & {
    citations?: readonly CitationData[];
    compact?: boolean;
    showStatusIcon?: boolean;
};
type CitationItemProps = React.ComponentProps<"li"> & {
    citation?: CitationData;
    compact?: boolean;
    showStatusIcon?: boolean;
};
type CitationReferenceProps = React.ComponentProps<"sup"> & {
    label: React.ReactNode;
    href?: string;
};
type CitationStatusBadgeProps = React.ComponentProps<"span"> & {
    status: CitationStatus;
    showIcon?: boolean;
    showLabel?: boolean;
};
type CitationExcerptProps = React.ComponentProps<"blockquote"> & {
    context?: React.ReactNode;
    contextHeader?: React.ReactNode;
    contextContentId?: string;
    contextOpen?: boolean;
    contextSource?: CitationContextSource;
    defaultContextOpen?: boolean;
    contextLabel?: React.ReactNode;
    collapseContextLabel?: React.ReactNode;
    onContextOpenChange?: (open: boolean) => void;
    showContextToggle?: boolean;
};
type CitationTextContextProps = React.ComponentProps<"div"> & {
    text?: React.ReactNode;
    citedText?: React.ReactNode;
    parts?: readonly CitationTextPart[];
    startText?: string;
    endText?: string;
    label?: React.ReactNode;
    active?: boolean;
};
type CitationAudioContextProps = Omit<React.ComponentProps<"div">, "title"> & {
    src: string;
    title?: React.ReactNode;
    startTime?: number;
    endTime?: number;
    transcript?: React.ReactNode;
    active?: boolean;
    audioProps?: Omit<React.ComponentProps<"audio">, "children" | "src">;
};
type CitationYouTubeContextProps = Omit<React.ComponentProps<"div">, "title"> & {
    videoId?: string;
    url?: string;
    title?: React.ReactNode;
    startTime?: number;
    active?: boolean;
    iframeProps?: Omit<React.ComponentProps<"iframe">, "src" | "title">;
};
type CitationPdfContextProps = Omit<React.ComponentProps<"div">, "title"> & {
    src: string;
    title?: React.ReactNode;
    page?: number;
    search?: string;
    active?: boolean;
    iframeProps?: Omit<React.ComponentProps<"iframe">, "src" | "title">;
};
declare function CitationList({ citations, compact, showStatusIcon, className, children, ...props }: CitationListProps): React.JSX.Element;
declare function CitationItem({ citation, compact, showStatusIcon, className, children, ...props }: CitationItemProps): React.JSX.Element;
declare function CitationReference({ label, href, className, children, ...props }: CitationReferenceProps): React.JSX.Element;
declare function CitationHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CitationMarker({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function CitationTitle({ href, className, children, ...props }: React.ComponentProps<"a"> & {
    href?: string;
}): React.JSX.Element;
declare function CitationMeta({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CitationMetaItem({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function CitationExcerpt({ className, children, context, contextContentId, contextHeader, contextOpen: controlledContextOpen, contextSource, defaultContextOpen, contextLabel, collapseContextLabel, onContextOpenChange, showContextToggle, ...props }: CitationExcerptProps): React.JSX.Element;
declare function CitationContext({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CitationContextText({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CitationTextContext({ className, children, text, citedText, parts, startText, endText, label, active, ...props }: CitationTextContextProps): React.JSX.Element;
declare function CitationAudioContext({ className, src, title, startTime, endTime, transcript, active, audioProps, ...props }: CitationAudioContextProps): React.JSX.Element;
declare function CitationYouTubeContext({ className, videoId, url, title, startTime, active, iframeProps, ...props }: CitationYouTubeContextProps): React.JSX.Element;
declare function CitationPdfContext({ className, src, title, page, search, active, iframeProps, ...props }: CitationPdfContextProps): React.JSX.Element;
declare function CitationNote({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CitationStatusBadge({ status, showIcon, showLabel, className, children, role, ...props }: CitationStatusBadgeProps): React.JSX.Element;

type CitationContextProps = React.ComponentProps<typeof CitationContext>;
type CitationContextTextProps = React.ComponentProps<typeof CitationContextText>;
type CitationHeaderProps = React.ComponentProps<typeof CitationHeader>;
type CitationMarkerProps = React.ComponentProps<typeof CitationMarker>;
type CitationMetaProps = React.ComponentProps<typeof CitationMeta>;
type CitationMetaItemProps = React.ComponentProps<typeof CitationMetaItem>;
type CitationNoteProps = React.ComponentProps<typeof CitationNote>;
type CitationTitleProps = React.ComponentProps<typeof CitationTitle>;

export { CitationAudioContext, type CitationAudioContextProps, type CitationAudioContextSource, CitationContext, type CitationContextProps, type CitationContextSource, CitationContextText, type CitationContextTextProps, type CitationData, CitationExcerpt, type CitationExcerptProps, CitationHeader, type CitationHeaderProps, CitationItem, type CitationItemProps, type CitationKind, CitationList, type CitationListProps, CitationMarker, type CitationMarkerProps, CitationMeta, CitationMetaItem, type CitationMetaItemProps, type CitationMetaProps, CitationNote, type CitationNoteProps, CitationPdfContext, type CitationPdfContextProps, type CitationPdfContextSource, CitationReference, type CitationReferenceProps, type CitationStatus, CitationStatusBadge, type CitationStatusBadgeProps, CitationTextContext, type CitationTextContextProps, type CitationTextContextSource, type CitationTextPart, type CitationTextPartType, CitationTitle, type CitationTitleProps, CitationYouTubeContext, type CitationYouTubeContextProps, type CitationYouTubeContextSource };
