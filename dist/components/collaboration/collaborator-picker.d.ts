import * as React from 'react';

type CollaboratorPickerParticipant = {
    id: string;
    name: string;
    secondaryText?: React.ReactNode;
    imageUrl?: string;
    presenceLabel?: string;
    disabled?: boolean;
};
type CollaboratorPickerBaseProps = Omit<React.ComponentProps<"div">, "onChange"> & {
    participants: readonly CollaboratorPickerParticipant[];
    inputLabel: string;
    getRemoveLabel: (participant: CollaboratorPickerParticipant) => string;
    placeholder?: string;
    emptyContent?: React.ReactNode;
    loadingContent?: React.ReactNode;
    loading?: boolean;
};
type CollaboratorPickerSingleProps = CollaboratorPickerBaseProps & {
    multiple?: false;
    selectedId: string | null;
    onSelectedIdChange: (selectedId: string | null) => void;
};
type CollaboratorPickerMultipleProps = CollaboratorPickerBaseProps & {
    multiple: true;
    selectedIds: readonly string[];
    onSelectedIdsChange: (selectedIds: string[]) => void;
};
type CollaboratorPickerProps = CollaboratorPickerSingleProps | CollaboratorPickerMultipleProps;
declare function CollaboratorPicker(pickerProps: CollaboratorPickerProps): React.JSX.Element;

export { CollaboratorPicker, type CollaboratorPickerParticipant, type CollaboratorPickerProps };
