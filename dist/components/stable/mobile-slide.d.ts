import * as React from 'react';
import { Drawer } from 'vaul';

declare function MobileSlide({ direction, ...props }: React.ComponentProps<typeof Drawer.Root>): React.JSX.Element;
declare function MobileSlideTrigger({ ...props }: React.ComponentProps<typeof Drawer.Trigger>): React.JSX.Element;
declare function MobileSlidePortal({ ...props }: React.ComponentProps<typeof Drawer.Portal>): React.JSX.Element;
declare function MobileSlideClose({ ...props }: React.ComponentProps<typeof Drawer.Close>): React.JSX.Element;
declare function MobileSlideOverlay({ className, ...props }: React.ComponentProps<typeof Drawer.Overlay>): React.JSX.Element;
declare function MobileSlideContent({ className, children, showHandle, showCloseButton, ...props }: React.ComponentProps<typeof Drawer.Content> & {
    showHandle?: boolean;
    showCloseButton?: boolean;
}): React.JSX.Element;
declare function MobileSlideHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function MobileSlideTitle({ className, ...props }: React.ComponentProps<typeof Drawer.Title>): React.JSX.Element;
declare function MobileSlideDescription({ className, ...props }: React.ComponentProps<typeof Drawer.Description>): React.JSX.Element;
declare function MobileSlideBody({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function MobileSlideFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;

type MobileSlideProps = React.ComponentProps<typeof MobileSlide>;
type MobileSlideBodyProps = React.ComponentProps<typeof MobileSlideBody>;
type MobileSlideCloseProps = React.ComponentProps<typeof MobileSlideClose>;
type MobileSlideContentProps = React.ComponentProps<typeof MobileSlideContent>;
type MobileSlideDescriptionProps = React.ComponentProps<typeof MobileSlideDescription>;
type MobileSlideFooterProps = React.ComponentProps<typeof MobileSlideFooter>;
type MobileSlideHeaderProps = React.ComponentProps<typeof MobileSlideHeader>;
type MobileSlideOverlayProps = React.ComponentProps<typeof MobileSlideOverlay>;
type MobileSlidePortalProps = React.ComponentProps<typeof MobileSlidePortal>;
type MobileSlideTitleProps = React.ComponentProps<typeof MobileSlideTitle>;
type MobileSlideTriggerProps = React.ComponentProps<typeof MobileSlideTrigger>;

export { MobileSlide, MobileSlideBody, type MobileSlideBodyProps, MobileSlideClose, type MobileSlideCloseProps, MobileSlideContent, type MobileSlideContentProps, MobileSlideDescription, type MobileSlideDescriptionProps, MobileSlideFooter, type MobileSlideFooterProps, MobileSlideHeader, type MobileSlideHeaderProps, MobileSlideOverlay, type MobileSlideOverlayProps, MobileSlidePortal, type MobileSlidePortalProps, type MobileSlideProps, MobileSlideTitle, type MobileSlideTitleProps, MobileSlideTrigger, type MobileSlideTriggerProps };
