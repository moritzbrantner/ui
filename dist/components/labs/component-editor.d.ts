import * as React from 'react';

type ComponentEditableValue = string | number | boolean | string[] | null | undefined;
type ComponentEditorControlType = "text" | "number" | "slider" | "boolean" | "select" | "textarea" | "color" | "className";
type ComponentEditorControl = {
    id: string;
    label: string;
    type: ComponentEditorControlType;
    value: ComponentEditableValue;
    description?: string;
    min?: number;
    max?: number;
    step?: number;
    placeholder?: string;
    options?: Array<{
        label: string;
        value: string | number | boolean;
    }>;
};
type EditableComponentDefinition = {
    id: string;
    label: string;
    importName: string;
    importFrom: string;
    controls: ComponentEditorControl[];
    buildSnippet: (values: Record<string, ComponentEditableValue>) => string;
};
type BuildJsxSnippetOptions = {
    importName: string | string[];
    importFrom: string;
    componentName?: string;
    props?: Record<string, ComponentEditableValue>;
    children?: string;
    selfClosing?: boolean;
};
type ComponentEditorContextValue = {
    definitions: EditableComponentDefinition[];
    selectedId?: string;
    selectedDefinition?: EditableComponentDefinition;
    selectedValues?: Record<string, ComponentEditableValue>;
    registerDefinition: (definition: EditableComponentDefinition) => void;
    unregisterDefinition: (id: string) => void;
    selectComponent: (id: string) => void;
    getValues: (definition: EditableComponentDefinition) => Record<string, ComponentEditableValue>;
    updateValues: (id: string, values: Record<string, ComponentEditableValue>) => void;
    resetComponent: (id: string) => void;
};
type ComponentEditorProviderProps = React.PropsWithChildren<{
    defaultSelectedId?: string;
}>;
type EditableComponentProps = Omit<React.ComponentProps<"div">, "children"> & {
    definition: EditableComponentDefinition;
    children: React.ReactNode | ((values: Record<string, ComponentEditableValue>) => React.ReactNode);
};
type ComponentEditorPanelProps = Omit<React.ComponentProps<"div">, "onChange"> & {
    emptyTitle?: React.ReactNode;
    emptyDescription?: React.ReactNode;
};
type ComponentEditorPreviewFrameProps = React.ComponentProps<"div"> & {
    label?: React.ReactNode;
};
declare function ComponentEditorProvider({ defaultSelectedId, children }: ComponentEditorProviderProps): React.JSX.Element;
declare function useComponentEditor(): ComponentEditorContextValue;
declare function EditableComponent({ definition, children, className, onClickCapture, ...props }: EditableComponentProps): React.JSX.Element;
declare function ComponentEditorPanel({ emptyTitle, emptyDescription, className, ...props }: ComponentEditorPanelProps): React.JSX.Element;
declare function ComponentEditorPreviewFrame({ label, className, children, ...props }: ComponentEditorPreviewFrameProps): React.JSX.Element;
declare function buildJsxSnippet({ importName, importFrom, componentName, props, children, selfClosing, }: BuildJsxSnippetOptions): string;

export { type BuildJsxSnippetOptions, type ComponentEditableValue, type ComponentEditorControl, type ComponentEditorControlType, ComponentEditorPanel, type ComponentEditorPanelProps, ComponentEditorPreviewFrame, type ComponentEditorPreviewFrameProps, ComponentEditorProvider, type ComponentEditorProviderProps, EditableComponent, type EditableComponentDefinition, type EditableComponentProps, buildJsxSnippet, useComponentEditor };
