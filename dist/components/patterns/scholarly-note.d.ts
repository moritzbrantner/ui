import * as React from 'react';

type ScholarlyNoteTone = "annotation" | "commentary" | "translation" | "variant";
type ScholarlyNoteProps = Omit<React.ComponentPropsWithoutRef<"aside">, "title"> & {
    title: React.ReactNode;
    label?: React.ReactNode;
    locator?: React.ReactNode;
    tone?: ScholarlyNoteTone;
};
declare function ScholarlyNote({ title, label, locator, tone, className, children, ...props }: ScholarlyNoteProps): React.JSX.Element;

export { ScholarlyNote, type ScholarlyNoteProps, type ScholarlyNoteTone };
