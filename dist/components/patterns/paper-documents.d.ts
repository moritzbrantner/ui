import * as React from 'react';

type DocumentPageProps = React.ComponentProps<"article"> & {
    pageNumber?: React.ReactNode;
    header?: React.ReactNode;
    footer?: React.ReactNode;
};
declare function DocumentPage({ pageNumber, header, footer, className, children, ...props }: DocumentPageProps): React.JSX.Element;
type PageThumbnail = {
    id: React.Key;
    label: React.ReactNode;
    thumbnail?: React.ReactNode;
};
type PageThumbnailRailProps = React.ComponentProps<"nav"> & {
    pages: readonly PageThumbnail[];
    selectedId?: React.Key | null;
    onSelect?: (id: React.Key) => void;
};
declare function PageThumbnailRail({ pages, selectedId, onSelect, className, ...props }: PageThumbnailRailProps): React.JSX.Element;
type OcrDiffProps = React.ComponentProps<"div"> & {
    original: string;
    extracted: string;
    originalLabel?: React.ReactNode;
    extractedLabel?: React.ReactNode;
};
declare function OcrDiff({ original, extracted, originalLabel, extractedLabel, className, ...props }: OcrDiffProps): React.JSX.Element;
type TranslationPairProps = React.ComponentProps<"div"> & {
    source: React.ReactNode;
    translation: React.ReactNode;
    sourceLanguage?: React.ReactNode;
    translationLanguage?: React.ReactNode;
};
declare function TranslationPair({ source, translation, sourceLanguage, translationLanguage, className, ...props }: TranslationPairProps): React.JSX.Element;
type DocumentOutlineItem = {
    id: string;
    label: React.ReactNode;
    level?: number;
    page?: React.ReactNode;
};
type DocumentOutlineProps = React.ComponentProps<"nav"> & {
    items: readonly DocumentOutlineItem[];
    activeId?: string | null;
    onSelect?: (id: string) => void;
};
declare function DocumentOutline({ items, activeId, onSelect, className, ...props }: DocumentOutlineProps): React.JSX.Element;
type AnnotationEntry = {
    id: React.Key;
    author?: React.ReactNode;
    timestamp?: React.ReactNode;
    body: React.ReactNode;
};
type AnnotationThreadProps = React.ComponentProps<"section"> & {
    entries: readonly AnnotationEntry[];
    title?: React.ReactNode;
};
declare function AnnotationThread({ entries, title, className, ...props }: AnnotationThreadProps): React.JSX.Element;

export { type AnnotationEntry, AnnotationThread, type AnnotationThreadProps, DocumentOutline, type DocumentOutlineItem, type DocumentOutlineProps, DocumentPage, type DocumentPageProps, OcrDiff, type OcrDiffProps, type PageThumbnail, PageThumbnailRail, type PageThumbnailRailProps, TranslationPair, type TranslationPairProps };
