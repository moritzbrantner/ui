import * as React from 'react';
import { VariantProps } from 'class-variance-authority';
import { HTMLMotionProps, MotionConfigProps, TargetAndTransition, Transition } from 'motion/react';
import { buttonVariants } from '../stable/button-variants.js';
import { TabsProps, TabsContentProps, TabsListProps, TabsTriggerProps } from '../stable/tabs.js';
import 'class-variance-authority/types';
import 'radix-ui';

type UiMotionProfileName = "pop" | "pulse";
type UiMotionRecipe = {
    button: {
        hover: TargetAndTransition;
        tap: TargetAndTransition;
        transition: Transition;
    };
    indicator: {
        transition: Transition;
    };
    toast: {
        initial: TargetAndTransition;
        animate: TargetAndTransition;
        exit: TargetAndTransition;
        transition: Transition;
    };
};
declare const uiMotionRecipes: {
    readonly pop: {
        readonly button: {
            readonly hover: {
                readonly y: -2;
                readonly scale: 1.028;
            };
            readonly tap: {
                readonly scale: 0.965;
            };
            readonly transition: {
                readonly type: "spring";
                readonly stiffness: 480;
                readonly damping: 28;
                readonly mass: 0.7;
            };
        };
        readonly indicator: {
            readonly transition: {
                readonly type: "spring";
                readonly stiffness: 430;
                readonly damping: 31;
                readonly mass: 0.72;
            };
        };
        readonly toast: {
            readonly initial: {
                readonly opacity: 0;
                readonly y: 12;
                readonly scale: 0.94;
            };
            readonly animate: {
                readonly opacity: 1;
                readonly y: 0;
                readonly scale: 1;
            };
            readonly exit: {
                readonly opacity: 0;
                readonly y: -6;
                readonly scale: 0.98;
            };
            readonly transition: {
                readonly type: "spring";
                readonly stiffness: 410;
                readonly damping: 30;
                readonly mass: 0.78;
            };
        };
    };
    readonly pulse: {
        readonly button: {
            readonly hover: {
                readonly y: -2.5;
                readonly scale: 1.02;
            };
            readonly tap: {
                readonly scale: 0.94;
            };
            readonly transition: {
                readonly type: "spring";
                readonly stiffness: 560;
                readonly damping: 24;
                readonly mass: 0.64;
            };
        };
        readonly indicator: {
            readonly transition: {
                readonly type: "spring";
                readonly stiffness: 520;
                readonly damping: 26;
                readonly mass: 0.68;
            };
        };
        readonly toast: {
            readonly initial: {
                readonly opacity: 0;
                readonly x: 18;
                readonly scale: 0.92;
            };
            readonly animate: {
                readonly opacity: 1;
                readonly x: 0;
                readonly scale: 1;
            };
            readonly exit: {
                readonly opacity: 0;
                readonly x: 12;
                readonly scale: 0.96;
            };
            readonly transition: {
                readonly type: "spring";
                readonly stiffness: 500;
                readonly damping: 27;
                readonly mass: 0.7;
            };
        };
    };
};
type UiMotionProviderProps = {
    children: React.ReactNode;
    profile: UiMotionProfileName;
    reducedMotion?: MotionConfigProps["reducedMotion"];
};
declare function UiMotionProvider({ children, profile, reducedMotion }: UiMotionProviderProps): React.JSX.Element;
type MotionButtonProps = HTMLMotionProps<"button"> & VariantProps<typeof buttonVariants> & {
    motionProfile?: UiMotionProfileName;
};
declare function MotionButton({ className, variant, size, motionProfile, disabled, ...props }: MotionButtonProps): React.JSX.Element;
type FlowButtonProps = Omit<HTMLMotionProps<"button">, "children"> & VariantProps<typeof buttonVariants> & {
    children?: React.ReactNode;
};
declare function FlowButton({ className, variant, size, disabled, children, onPointerEnter, onPointerMove, onPointerLeave, style, ...props }: FlowButtonProps): React.JSX.Element;
type MotionTabsProps = TabsProps & {
    motionProfile?: UiMotionProfileName;
};
type MotionTabsListProps = TabsListProps;
type MotionTabsTriggerProps = TabsTriggerProps;
type MotionTabsContentProps = TabsContentProps;
declare function MotionTabs({ value, defaultValue, onValueChange, motionProfile, ...props }: MotionTabsProps): React.JSX.Element;
declare function MotionTabsList({ className, ...props }: MotionTabsListProps): React.JSX.Element;
declare function MotionTabsTrigger({ className, value, children, ...props }: MotionTabsTriggerProps): React.JSX.Element;
declare function MotionTabsContent({ className, ...props }: MotionTabsContentProps): React.JSX.Element;
type KineticAccordionProps = Omit<HTMLMotionProps<"section">, "title"> & {
    title: React.ReactNode;
    description?: React.ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    disabled?: boolean;
};
declare function KineticAccordion({ title, description, open, defaultOpen, onOpenChange, disabled, className, children, ...props }: KineticAccordionProps): React.JSX.Element;
type MotionToastProps = Omit<HTMLMotionProps<"div">, "title"> & {
    open: boolean;
    onOpenChange?: (open: boolean) => void;
    title: React.ReactNode;
    description?: React.ReactNode;
    action?: React.ReactNode;
    motionProfile?: UiMotionProfileName;
};
declare function MotionToast({ open, onOpenChange, title, description, action, motionProfile, className, ...props }: MotionToastProps): React.JSX.Element;

export { FlowButton, type FlowButtonProps, KineticAccordion, type KineticAccordionProps, MotionButton, type MotionButtonProps, MotionTabs, MotionTabsContent, type MotionTabsContentProps, MotionTabsList, type MotionTabsListProps, type MotionTabsProps, MotionTabsTrigger, type MotionTabsTriggerProps, MotionToast, type MotionToastProps, type UiMotionProfileName, UiMotionProvider, type UiMotionProviderProps, type UiMotionRecipe, uiMotionRecipes };
