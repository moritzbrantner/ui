import * as React from 'react';

type ApparatusEntryData = {
    id: string;
    witness: React.ReactNode;
    reading: React.ReactNode;
    locator?: React.ReactNode;
    note?: React.ReactNode;
};
type ApparatusListProps = React.ComponentPropsWithoutRef<"ol"> & {
    entries?: readonly ApparatusEntryData[];
};
type ApparatusEntryProps = React.ComponentPropsWithoutRef<"li"> & {
    entry?: ApparatusEntryData;
};
type ApparatusWitnessProps = React.ComponentPropsWithoutRef<"span">;
type ApparatusReadingProps = React.ComponentPropsWithoutRef<"span">;
type ApparatusNoteProps = React.ComponentPropsWithoutRef<"span">;
declare function ApparatusList({ entries, className, children, ...props }: ApparatusListProps): React.JSX.Element;
declare function ApparatusEntry({ entry, className, children, ...props }: ApparatusEntryProps): React.JSX.Element;
declare function ApparatusWitness({ className, ...props }: ApparatusWitnessProps): React.JSX.Element;
declare function ApparatusReading({ className, ...props }: ApparatusReadingProps): React.JSX.Element;
declare function ApparatusNote({ className, ...props }: ApparatusNoteProps): React.JSX.Element;

export { ApparatusEntry, type ApparatusEntryData, type ApparatusEntryProps, ApparatusList, type ApparatusListProps, ApparatusNote, type ApparatusNoteProps, ApparatusReading, type ApparatusReadingProps, ApparatusWitness, type ApparatusWitnessProps };
