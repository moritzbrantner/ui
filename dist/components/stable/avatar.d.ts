import * as React from 'react';
import { Avatar as Avatar$1 } from 'radix-ui';

declare const avatarShapeStyles: {
    readonly round: {
        readonly borderRadius: "9999px";
    };
    readonly square: {
        readonly borderRadius: "var(--radius-md)";
    };
    readonly hexagonal: {
        readonly clipPath: "polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%)";
    };
    readonly octagonal: {
        readonly clipPath: "polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%)";
    };
};

type AvatarSize = "xs" | "sm" | "default" | "lg" | "xl";
type AvatarShape = keyof typeof avatarShapeStyles;
type AvatarRootProps = React.ComponentProps<typeof Avatar$1.Root> & {
    size?: AvatarSize;
    shape?: AvatarShape;
};
type AvatarProps = Omit<AvatarRootProps, "children"> & {
    name?: string | null;
    imageUrl?: string | null;
    imageAlt?: string;
    initials?: string;
    maxInitials?: number;
    online?: boolean;
    fallback?: React.ReactNode;
};
declare function AvatarRoot({ className, size, shape, style, ...props }: AvatarRootProps): React.JSX.Element;
declare function Avatar({ className, size, shape, name, imageUrl, imageAlt, initials, maxInitials, online, fallback, ...props }: AvatarProps): React.JSX.Element;
declare function AvatarImage({ className, ...props }: React.ComponentProps<typeof Avatar$1.Image>): React.JSX.Element;
type AvatarFallbackProps = React.ComponentProps<typeof Avatar$1.Fallback> & {
    name?: string | null;
    initials?: string;
    maxInitials?: number;
};
declare function AvatarFallback({ className, children, initials, name, maxInitials, ...props }: AvatarFallbackProps): React.JSX.Element;
declare function AvatarBadge({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
declare function getAvatarInitials(name: string | null | undefined, { fallback, maxInitials, }?: {
    fallback?: string;
    maxInitials?: number;
}): string;

type AvatarImageProps = React.ComponentProps<typeof AvatarImage>;
type AvatarBadgeProps = React.ComponentProps<typeof AvatarBadge>;

export { Avatar, AvatarBadge, type AvatarBadgeProps, AvatarFallback, type AvatarFallbackProps, AvatarImage, type AvatarImageProps, type AvatarProps, AvatarRoot, type AvatarRootProps, type AvatarShape, type AvatarSize, getAvatarInitials };
