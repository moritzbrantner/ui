import * as React from 'react';

type ImageCropperCrop = {
    x: number;
    y: number;
    zoom: number;
};
type ImageCropperSize = {
    width: number;
    height: number;
};
type ImageCropperCropArea = {
    x: number;
    y: number;
    width: number;
    height: number;
};
type ImageCropperShape = "rectangle" | "circle";
type ImageCropperProps = Omit<React.ComponentProps<"div">, "onChange"> & {
    src: string;
    alt?: string;
    aspectRatio?: number;
    crop?: ImageCropperCrop;
    defaultCrop?: Partial<ImageCropperCrop>;
    disabled?: boolean;
    maxZoom?: number;
    minZoom?: number;
    onCropChange?: (crop: ImageCropperCrop) => void;
    onCropComplete?: (cropArea: ImageCropperCropArea, crop: ImageCropperCrop) => void;
    shape?: ImageCropperShape;
    showControls?: boolean;
    showGrid?: boolean;
    showStatus?: boolean;
    zoomStep?: number;
};
type CreateCroppedImageOptions = {
    background?: string;
    height?: number;
    mimeType?: string;
    quality?: number;
    shape?: ImageCropperShape;
    width?: number;
};
declare function ImageCropper({ src, alt, aspectRatio, crop, defaultCrop, disabled, maxZoom, minZoom, onCropChange, onCropComplete, shape, showControls, showGrid, showStatus, zoomStep, className, ...props }: ImageCropperProps): React.JSX.Element;
declare function clampImageCrop(crop: Partial<ImageCropperCrop>, imageSize: ImageCropperSize, viewportSize: ImageCropperSize, minZoom?: number, maxZoom?: number): {
    x: number;
    y: number;
    zoom: number;
};
declare function getImageCropArea(crop: Partial<ImageCropperCrop>, imageSize: ImageCropperSize, viewportSize: ImageCropperSize): ImageCropperCropArea;
declare function createCroppedImageBlob(image: CanvasImageSource, cropArea: ImageCropperCropArea, { background, height, mimeType, quality, shape, width, }?: CreateCroppedImageOptions): Promise<Blob>;
declare function createCroppedImageDataUrl(image: CanvasImageSource, cropArea: ImageCropperCropArea, { background, height, mimeType, quality, shape, width, }?: CreateCroppedImageOptions): string;

export { type CreateCroppedImageOptions, ImageCropper, type ImageCropperCrop, type ImageCropperCropArea, type ImageCropperProps, type ImageCropperShape, type ImageCropperSize, clampImageCrop, createCroppedImageBlob, createCroppedImageDataUrl, getImageCropArea };
