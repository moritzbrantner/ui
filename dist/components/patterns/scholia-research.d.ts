import * as React from 'react';

type MarginaliaNote = {
    id: React.Key;
    locator?: React.ReactNode;
    label?: React.ReactNode;
    children: React.ReactNode;
};
type MarginaliaRailProps = React.ComponentProps<"aside"> & {
    notes: readonly MarginaliaNote[];
    title?: React.ReactNode;
};
declare function MarginaliaRail({ notes, title, className, ...props }: MarginaliaRailProps): React.JSX.Element;
type CitationTrailItem = {
    id: React.Key;
    author: React.ReactNode;
    work: React.ReactNode;
    locator?: React.ReactNode;
    relation?: React.ReactNode;
    href?: string;
};
type CitationTrailProps = React.ComponentProps<"ol"> & {
    items: readonly CitationTrailItem[];
};
declare function CitationTrail({ items, className, ...props }: CitationTrailProps): React.JSX.Element;
type InterpretationReading = {
    id: React.Key;
    label: React.ReactNode;
    source?: React.ReactNode;
    children: React.ReactNode;
    preferred?: boolean;
};
type InterpretationCompareProps = React.ComponentProps<"div"> & {
    readings: readonly InterpretationReading[];
};
declare function InterpretationCompare({ readings, className, ...props }: InterpretationCompareProps): React.JSX.Element;
type PassageNavigatorProps = React.ComponentProps<"nav"> & {
    work?: React.ReactNode;
    book?: React.ReactNode;
    chapter?: React.ReactNode;
    section?: React.ReactNode;
    locator?: React.ReactNode;
    onPrevious?: () => void;
    onNext?: () => void;
};
declare function PassageNavigator({ work, book, chapter, section, locator, onPrevious, onNext, className, ...props }: PassageNavigatorProps): React.JSX.Element;
type WitnessMatrixRow = {
    id: React.Key;
    lemma: React.ReactNode;
    readings: Readonly<Record<string, React.ReactNode>>;
};
type WitnessMatrixProps = React.ComponentProps<"div"> & {
    witnesses: readonly string[];
    rows: readonly WitnessMatrixRow[];
    caption?: React.ReactNode;
};
declare function WitnessMatrix({ witnesses, rows, caption, className, ...props }: WitnessMatrixProps): React.JSX.Element;
type LemmaAnchorProps = React.ComponentProps<"mark"> & {
    lemmaId?: string;
    noteCount?: number;
    active?: boolean;
};
declare function LemmaAnchor({ lemmaId, noteCount, active, className, children, ...props }: LemmaAnchorProps): React.JSX.Element;

export { CitationTrail, type CitationTrailItem, type CitationTrailProps, InterpretationCompare, type InterpretationCompareProps, type InterpretationReading, LemmaAnchor, type LemmaAnchorProps, type MarginaliaNote, MarginaliaRail, type MarginaliaRailProps, PassageNavigator, type PassageNavigatorProps, WitnessMatrix, type WitnessMatrixProps, type WitnessMatrixRow };
