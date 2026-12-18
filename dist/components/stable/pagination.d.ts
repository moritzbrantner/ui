import * as React from 'react';
import { Button } from './button.js';
import 'class-variance-authority';
import './button-variants.js';
import 'class-variance-authority/types';

declare function Pagination({ className, ...props }: React.ComponentProps<"nav">): React.JSX.Element;
declare function PaginationContent({ className, ...props }: React.ComponentProps<"ul">): React.JSX.Element;
declare function PaginationItem({ ...props }: React.ComponentProps<"li">): React.JSX.Element;
type PaginationLinkProps = {
    isActive?: boolean;
} & Pick<React.ComponentProps<typeof Button>, "size"> & React.ComponentProps<"a">;
declare function PaginationLink({ className, isActive, size, ...props }: PaginationLinkProps): React.JSX.Element;
declare function PaginationPrevious({ className, text, ...props }: React.ComponentProps<typeof PaginationLink> & {
    text?: string;
}): React.JSX.Element;
declare function PaginationNext({ className, text, ...props }: React.ComponentProps<typeof PaginationLink> & {
    text?: string;
}): React.JSX.Element;
declare function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;

type PaginationProps = React.ComponentProps<typeof Pagination>;
type PaginationContentProps = React.ComponentProps<typeof PaginationContent>;
type PaginationEllipsisProps = React.ComponentProps<typeof PaginationEllipsis>;
type PaginationItemProps = React.ComponentProps<typeof PaginationItem>;
type PaginationNextProps = React.ComponentProps<typeof PaginationNext>;
type PaginationPreviousProps = React.ComponentProps<typeof PaginationPrevious>;

export { Pagination, PaginationContent, type PaginationContentProps, PaginationEllipsis, type PaginationEllipsisProps, PaginationItem, type PaginationItemProps, PaginationLink, type PaginationLinkProps, PaginationNext, type PaginationNextProps, PaginationPrevious, type PaginationPreviousProps, type PaginationProps };
