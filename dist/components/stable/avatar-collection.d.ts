import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { VariantProps } from 'class-variance-authority';
import { AvatarProps, AvatarShape } from './avatar.js';
import 'radix-ui';

declare const avatarCollectionVariants: (props?: ({
    spacing?: "normal" | "loose" | "tight" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type AvatarCollectionSpacing = NonNullable<VariantProps<typeof avatarCollectionVariants>["spacing"]>;
type AvatarCollectionItem = AvatarProps & {
    key?: React.Key;
};
type AvatarCollectionProps = Omit<React.ComponentProps<"div">, "children"> & {
    users: AvatarCollectionItem[];
    maxVisible?: number;
    overflowLabel?: React.ReactNode;
    overflowShape?: AvatarShape;
} & VariantProps<typeof avatarCollectionVariants>;
declare function AvatarCollection({ className, users, maxVisible, overflowLabel, overflowShape, spacing, ...props }: AvatarCollectionProps): React.JSX.Element;
declare function AvatarCollectionCount({ className, shape, style, ...props }: React.ComponentProps<"div"> & {
    shape?: AvatarShape;
}): React.JSX.Element;
declare function AvatarGroup(props: React.ComponentProps<typeof AvatarCollection>): React.JSX.Element;
declare function AvatarGroupCount(props: React.ComponentProps<typeof AvatarCollectionCount>): React.JSX.Element;

type AvatarCollectionCountProps = React.ComponentProps<typeof AvatarCollectionCount>;
type AvatarGroupProps = React.ComponentProps<typeof AvatarGroup>;
type AvatarGroupCountProps = React.ComponentProps<typeof AvatarGroupCount>;

export { AvatarCollection, AvatarCollectionCount, type AvatarCollectionCountProps, type AvatarCollectionItem, type AvatarCollectionProps, type AvatarCollectionSpacing, AvatarGroup, AvatarGroupCount, type AvatarGroupCountProps, type AvatarGroupProps, avatarCollectionVariants };
