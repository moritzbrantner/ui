import * as React from 'react';
import { ApparatusEntryData } from './apparatus-list.js';
import { ScholarlyNoteTone } from './scholarly-note.js';

type ScholiaWorkbenchNote = {
    id: string;
    title: React.ReactNode;
    content: React.ReactNode;
    label?: React.ReactNode;
    locator?: React.ReactNode;
    tone?: ScholarlyNoteTone;
};
type ScholiaSourceWorkbenchProps = Omit<React.ComponentPropsWithoutRef<"section">, "title"> & {
    title: React.ReactNode;
    description?: React.ReactNode;
    source?: React.ReactNode;
    locator?: React.ReactNode;
    original: React.ReactNode;
    originalLabel?: React.ReactNode;
    originalLanguage?: React.ReactNode;
    originalLanguageCode?: string;
    originalDirection?: React.HTMLAttributes<HTMLElement>["dir"];
    translation?: React.ReactNode;
    translationLabel?: React.ReactNode;
    translationLanguage?: React.ReactNode;
    translationLanguageCode?: string;
    toolbar?: React.ReactNode;
    metadata?: React.ReactNode;
    actions?: React.ReactNode;
    notes?: readonly ScholiaWorkbenchNote[];
    apparatus?: readonly ApparatusEntryData[];
};
declare function ScholiaSourceWorkbench({ title, description, source, locator, original, originalLabel, originalLanguage, originalLanguageCode, originalDirection, translation, translationLabel, translationLanguage, translationLanguageCode, toolbar, metadata, actions, notes, apparatus, className, ...props }: ScholiaSourceWorkbenchProps): React.JSX.Element;

export { ScholiaSourceWorkbench, type ScholiaSourceWorkbenchProps, type ScholiaWorkbenchNote };
