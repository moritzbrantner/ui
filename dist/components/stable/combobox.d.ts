import * as React from 'react';
import { Combobox as Combobox$1 } from '@base-ui/react';

declare const Combobox: typeof Combobox$1.Root;
declare function ComboboxValue({ ...props }: Combobox$1.Value.Props): React.JSX.Element;
declare function ComboboxTrigger({ className, children, ...props }: Combobox$1.Trigger.Props): React.JSX.Element;
declare function ComboboxInput({ className, children, disabled, showTrigger, showClear, ...props }: Combobox$1.Input.Props & {
    showTrigger?: boolean;
    showClear?: boolean;
}): React.JSX.Element;
declare function ComboboxContent({ className, side, sideOffset, align, alignOffset, anchor, ...props }: Combobox$1.Popup.Props & Pick<Combobox$1.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset" | "anchor">): React.JSX.Element;
declare function ComboboxList({ className, ...props }: Combobox$1.List.Props): React.JSX.Element;
declare function ComboboxItem({ className, children, ...props }: Combobox$1.Item.Props): React.JSX.Element;
declare function ComboboxGroup({ className, ...props }: Combobox$1.Group.Props): React.JSX.Element;
declare function ComboboxLabel({ className, ...props }: Combobox$1.GroupLabel.Props): React.JSX.Element;
declare function ComboboxCollection({ ...props }: Combobox$1.Collection.Props): React.JSX.Element;
declare function ComboboxEmpty({ className, ...props }: Combobox$1.Empty.Props): React.JSX.Element;
declare function ComboboxSeparator({ className, ...props }: Combobox$1.Separator.Props): React.JSX.Element;
declare function ComboboxChips({ className, ...props }: React.ComponentPropsWithRef<typeof Combobox$1.Chips> & Combobox$1.Chips.Props): React.JSX.Element;
declare function ComboboxChip({ className, children, showRemove, ...props }: Combobox$1.Chip.Props & {
    showRemove?: boolean;
}): React.JSX.Element;
declare function ComboboxChipsInput({ className, ...props }: Combobox$1.Input.Props): React.JSX.Element;
declare function useComboboxAnchor(): React.RefObject<HTMLDivElement | null>;

type ComboboxProps = React.ComponentProps<typeof Combobox>;
type ComboboxInputProps = React.ComponentProps<typeof ComboboxInput>;
type ComboboxContentProps = React.ComponentProps<typeof ComboboxContent>;
type ComboboxListProps = React.ComponentProps<typeof ComboboxList>;
type ComboboxItemProps = React.ComponentProps<typeof ComboboxItem>;
type ComboboxGroupProps = React.ComponentProps<typeof ComboboxGroup>;
type ComboboxLabelProps = React.ComponentProps<typeof ComboboxLabel>;
type ComboboxCollectionProps = React.ComponentProps<typeof ComboboxCollection>;
type ComboboxEmptyProps = React.ComponentProps<typeof ComboboxEmpty>;
type ComboboxSeparatorProps = React.ComponentProps<typeof ComboboxSeparator>;
type ComboboxChipsProps = React.ComponentProps<typeof ComboboxChips>;
type ComboboxChipProps = React.ComponentProps<typeof ComboboxChip>;
type ComboboxChipsInputProps = React.ComponentProps<typeof ComboboxChipsInput>;
type ComboboxTriggerProps = React.ComponentProps<typeof ComboboxTrigger>;
type ComboboxValueProps = React.ComponentProps<typeof ComboboxValue>;

export { Combobox, ComboboxChip, type ComboboxChipProps, ComboboxChips, ComboboxChipsInput, type ComboboxChipsInputProps, type ComboboxChipsProps, ComboboxCollection, type ComboboxCollectionProps, ComboboxContent, type ComboboxContentProps, ComboboxEmpty, type ComboboxEmptyProps, ComboboxGroup, type ComboboxGroupProps, ComboboxInput, type ComboboxInputProps, ComboboxItem, type ComboboxItemProps, ComboboxLabel, type ComboboxLabelProps, ComboboxList, type ComboboxListProps, type ComboboxProps, ComboboxSeparator, type ComboboxSeparatorProps, ComboboxTrigger, type ComboboxTriggerProps, ComboboxValue, type ComboboxValueProps, useComboboxAnchor };
