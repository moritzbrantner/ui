import * as React from 'react';

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type QuestionnaireChoiceVariant = "cards" | "list" | "scale" | "pop" | "pulse";
type QuestionnaireQuestionColumns = 1 | 2 | 3;
type QuestionnairePollResultsVariant = "default" | "pop" | "pulse";
type QuestionnaireTextAnswerVariant = "default" | "pop" | "pulse";
type QuestionnaireOption = {
    value: string;
    label: React.ReactNode;
    description?: React.ReactNode;
    leading?: React.ReactNode;
    disabled?: boolean;
    ariaLabel?: string;
};
type QuestionnairePollResult = {
    value: string;
    label: React.ReactNode;
    count: number;
    percentage?: number;
    ariaLabel?: string;
};
type QuestionnaireProps = Omit<React.ComponentProps<"section">, "title"> & {
    title?: React.ReactNode;
    description?: React.ReactNode;
    titleLevel?: HeadingLevel;
    currentStep?: number;
    totalSteps?: number;
    progressLabel?: React.ReactNode;
    progressAriaLabel?: string;
    footer?: React.ReactNode;
};
declare function Questionnaire({ className, title, description, titleLevel, currentStep, totalSteps, progressLabel, progressAriaLabel, footer, children, ...props }: QuestionnaireProps): React.JSX.Element;
type QuestionnaireQuestionProps = Omit<React.ComponentProps<"fieldset">, "id"> & {
    id: string;
    legend: React.ReactNode;
    description?: React.ReactNode;
    error?: React.ReactNode;
};
declare function QuestionnaireQuestion({ className, id, legend, description, error, children, "aria-describedby": ariaDescribedBy, ...props }: QuestionnaireQuestionProps): React.JSX.Element;
type QuestionnaireSingleChoiceProps = Omit<React.ComponentProps<"div">, "children"> & {
    options: readonly QuestionnaireOption[];
    /**
     * Radio group name. Like any native radio group it must be unique within its form (or the
     * page, outside forms); option ids derive from `id ?? name`, so pass a distinct `id` when the
     * same name is reused across separate forms on one page.
     */
    name: string;
    defaultValue?: string;
    variant?: QuestionnaireChoiceVariant;
    columns?: QuestionnaireQuestionColumns;
    required?: boolean;
    disabled?: boolean;
    scaleStartLabel?: React.ReactNode;
    scaleEndLabel?: React.ReactNode;
};
declare function QuestionnaireSingleChoice({ className, id, options, name, defaultValue, variant, columns, required, disabled, scaleStartLabel, scaleEndLabel, ...props }: QuestionnaireSingleChoiceProps): React.JSX.Element;
type QuestionnaireTextAnswerProps = Omit<React.ComponentProps<"textarea">, "children" | "id"> & {
    id: string;
    label: React.ReactNode;
    hint?: React.ReactNode;
    variant?: QuestionnaireTextAnswerVariant;
    inputClassName?: string;
};
declare function QuestionnaireTextAnswer({ className, inputClassName, id, label, hint, variant, rows, "aria-describedby": ariaDescribedBy, ...props }: QuestionnaireTextAnswerProps): React.JSX.Element;
type QuestionnairePollResultsProps = Omit<React.ComponentProps<"div">, "children" | "results"> & {
    results: readonly QuestionnairePollResult[];
    totalResponses?: number;
    selectedValue?: string;
    showCounts?: boolean;
    caption?: React.ReactNode;
    variant?: QuestionnairePollResultsVariant;
    /** Visually hidden text announced after the result matching `selectedValue`. */
    selectedLabel?: string;
};
declare function QuestionnairePollResults({ className, results, totalResponses, selectedValue, showCounts, caption, variant, selectedLabel, ...props }: QuestionnairePollResultsProps): React.JSX.Element;

export { type HeadingLevel, Questionnaire, type QuestionnaireChoiceVariant, type QuestionnaireOption, type QuestionnairePollResult, QuestionnairePollResults, type QuestionnairePollResultsProps, type QuestionnairePollResultsVariant, type QuestionnaireProps, QuestionnaireQuestion, type QuestionnaireQuestionColumns, type QuestionnaireQuestionProps, QuestionnaireSingleChoice, type QuestionnaireSingleChoiceProps, QuestionnaireTextAnswer, type QuestionnaireTextAnswerProps, type QuestionnaireTextAnswerVariant };
