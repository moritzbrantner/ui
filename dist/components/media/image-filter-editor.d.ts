import * as React from 'react';

type ImageFilterValue = {
    brightness: number;
    contrast: number;
    grayscale: number;
    hueRotate: number;
    saturate: number;
    sepia: number;
};
type ImageFilterPreset = {
    id: string;
    label: string;
    value: ImageFilterValue;
};
type ImageFilterEditorProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange" | "value"> & {
    alt?: string;
    defaultValue?: Partial<ImageFilterValue>;
    disabled?: boolean;
    emptyState?: React.ReactNode;
    onValueChange?: (value: ImageFilterValue) => void;
    presets?: ImageFilterPreset[];
    showCompare?: boolean;
    showPresets?: boolean;
    showReset?: boolean;
    src?: string | null;
    value?: ImageFilterValue;
};
declare const DEFAULT_IMAGE_FILTER_VALUE: ImageFilterValue;
declare const imageFilterPresets: ImageFilterPreset[];
declare function ImageFilterEditor({ alt, className, defaultValue, disabled, emptyState, onValueChange, presets, showCompare, showPresets, showReset, src, value, ...props }: ImageFilterEditorProps): React.JSX.Element;
declare function normalizeImageFilterValue(value?: Partial<ImageFilterValue> | null | undefined): {
    brightness: number;
    contrast: number;
    grayscale: number;
    hueRotate: number;
    saturate: number;
    sepia: number;
};
declare function getImageFilterStyle(value?: Partial<ImageFilterValue> | null | undefined): string;
declare function areImageFilterValuesEqual(left: Partial<ImageFilterValue>, right: Partial<ImageFilterValue>): boolean;

export { DEFAULT_IMAGE_FILTER_VALUE, ImageFilterEditor, type ImageFilterEditorProps, type ImageFilterPreset, type ImageFilterValue, areImageFilterValuesEqual, getImageFilterStyle, imageFilterPresets, normalizeImageFilterValue };
