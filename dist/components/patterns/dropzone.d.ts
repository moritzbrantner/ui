import * as React from 'react';
import { UploadIcon } from 'lucide-react';

declare function Dropzone({ className, ...props }: React.ComponentProps<"label">): React.JSX.Element;
declare function DropzoneInput({ className, type, ...props }: React.ComponentProps<"input">): React.JSX.Element;
declare function DropzoneIcon({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DropzoneContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DropzoneTitle({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function DropzoneDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function DropzoneDefaultIcon(props: React.ComponentProps<typeof UploadIcon>): React.JSX.Element;

type DropzoneProps = React.ComponentProps<typeof Dropzone>;
type DropzoneInputProps = React.ComponentProps<typeof DropzoneInput>;
type DropzoneIconProps = React.ComponentProps<typeof DropzoneIcon>;
type DropzoneContentProps = React.ComponentProps<typeof DropzoneContent>;
type DropzoneTitleProps = React.ComponentProps<typeof DropzoneTitle>;
type DropzoneDescriptionProps = React.ComponentProps<typeof DropzoneDescription>;
type DropzoneDefaultIconProps = React.ComponentProps<typeof DropzoneDefaultIcon>;

export { Dropzone, DropzoneContent, type DropzoneContentProps, DropzoneDefaultIcon, type DropzoneDefaultIconProps, DropzoneDescription, type DropzoneDescriptionProps, DropzoneIcon, type DropzoneIconProps, DropzoneInput, type DropzoneInputProps, type DropzoneProps, DropzoneTitle, type DropzoneTitleProps };
