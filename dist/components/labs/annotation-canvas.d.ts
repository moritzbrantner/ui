import * as React from 'react';

type AnnotationCanvasShape = "rectangle" | "polygon" | "point";
type AnnotationCanvasTool = "select" | "rectangle" | "polygon" | "point";
type AnnotationCanvasPoint = {
    x: number;
    y: number;
};
type AnnotationCanvasAnnotation = {
    id: string;
    shape: AnnotationCanvasShape;
    points: AnnotationCanvasPoint[];
    label?: string;
    color?: string;
};
type AnnotationCanvasProps = Omit<React.ComponentProps<"div">, "onChange"> & {
    annotations: AnnotationCanvasAnnotation[];
    onAnnotationsChange?: (annotations: AnnotationCanvasAnnotation[]) => void;
    ariaLabel?: string;
    createAnnotationId?: () => string;
    onAnnotationCreate?: (annotation: AnnotationCanvasAnnotation) => void;
    onAnnotationMove?: (annotation: AnnotationCanvasAnnotation) => void;
    onAnnotationDelete?: (annotation: AnnotationCanvasAnnotation) => void;
    selectedAnnotationId?: string | null;
    onSelectedAnnotationChange?: (annotationId: string | null, annotation?: AnnotationCanvasAnnotation) => void;
    tool?: AnnotationCanvasTool;
    onToolChange?: (tool: AnnotationCanvasTool) => void;
    width: number;
    height: number;
    imageUrl?: string;
    readOnly?: boolean;
};
type AnnotationCanvasToolbarProps = React.ComponentProps<"div"> & {
    tool: AnnotationCanvasTool;
    onToolChange?: (tool: AnnotationCanvasTool) => void;
    readOnly?: boolean;
};
declare function AnnotationCanvas({ annotations, onAnnotationsChange, selectedAnnotationId, onSelectedAnnotationChange, tool, onToolChange, width, height, imageUrl, readOnly, ariaLabel, createAnnotationId, onAnnotationCreate, onAnnotationMove, onAnnotationDelete, className, ...props }: AnnotationCanvasProps): React.JSX.Element;
declare function AnnotationCanvasToolbar({ tool, onToolChange, readOnly, className, ...props }: AnnotationCanvasToolbarProps): React.JSX.Element;

export { AnnotationCanvas, type AnnotationCanvasAnnotation, type AnnotationCanvasPoint, type AnnotationCanvasProps, type AnnotationCanvasShape, type AnnotationCanvasTool, AnnotationCanvasToolbar, type AnnotationCanvasToolbarProps };
