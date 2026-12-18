import * as React from 'react';
import { Textarea } from '../stable/textarea.js';

type MentionCandidate = {
    id: string;
    label: string;
    secondaryText?: React.ReactNode;
    imageUrl?: string;
    disabled?: boolean;
};
type MentionRange = {
    start: number;
    end: number;
    query: string;
};
declare function getActiveMention(value: string, caret: number): MentionRange | null;
declare function insertMention(value: string, range: MentionRange, label: string): {
    value: string;
    caret: number;
};
type MentionTextareaProps = Omit<React.ComponentProps<typeof Textarea>, "value" | "defaultValue" | "onChange" | "onSelect" | "aria-label" | "aria-labelledby"> & ({
    inputLabel: string;
    inputLabelledBy?: never;
} | {
    inputLabel?: never;
    inputLabelledBy: string;
}) & {
    value: string;
    candidates: readonly MentionCandidate[];
    onValueChange: (value: string) => void;
    onMentionQueryChange?: (range: MentionRange | null) => void;
    onMentionSelect?: (candidate: MentionCandidate, range: MentionRange) => void;
    suggestionsLabel: string;
    emptyContent?: React.ReactNode;
};
declare function MentionTextarea({ value, candidates, onValueChange, onMentionQueryChange, onMentionSelect, inputLabel, inputLabelledBy, suggestionsLabel, emptyContent, className, onKeyDown, ...props }: MentionTextareaProps): React.JSX.Element;
declare function MentionSuggestions({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
type MentionOptionProps = Omit<React.ComponentProps<"button">, "onSelect"> & {
    candidate: MentionCandidate;
    active?: boolean;
    onSelect?: () => void;
};
declare function MentionOption({ candidate, active, onSelect, className, ...props }: MentionOptionProps): React.JSX.Element;

type MentionSuggestionsProps = React.ComponentProps<typeof MentionSuggestions>;

export { type MentionCandidate, MentionOption, type MentionOptionProps, type MentionRange, MentionSuggestions, type MentionSuggestionsProps, MentionTextarea, type MentionTextareaProps, getActiveMention, insertMention };
