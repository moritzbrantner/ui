import * as React from 'react';
import { HTMLMotionProps, MotionConfigProps, Transition } from 'motion/react';

type PopRewardLevel = "subtle" | "satisfying" | "celebration";
type PopRewardRecipe = {
    particleCount: number;
    particleDistance: number;
    particleDuration: number;
    entryOffset: number;
    entryScale: number;
    overshootScale: number;
    transition: Transition;
};
declare const popRewardRecipes: {
    readonly subtle: {
        readonly particleCount: 4;
        readonly particleDistance: 18;
        readonly particleDuration: 0.32;
        readonly entryOffset: 5;
        readonly entryScale: 0.97;
        readonly overshootScale: 1.018;
        readonly transition: {
            readonly type: "spring";
            readonly stiffness: 520;
            readonly damping: 34;
            readonly mass: 0.62;
        };
    };
    readonly satisfying: {
        readonly particleCount: 8;
        readonly particleDistance: 29;
        readonly particleDuration: 0.48;
        readonly entryOffset: 9;
        readonly entryScale: 0.92;
        readonly overshootScale: 1.045;
        readonly transition: {
            readonly type: "spring";
            readonly stiffness: 430;
            readonly damping: 27;
            readonly mass: 0.7;
        };
    };
    readonly celebration: {
        readonly particleCount: 12;
        readonly particleDistance: 44;
        readonly particleDuration: 0.72;
        readonly entryOffset: 15;
        readonly entryScale: 0.84;
        readonly overshootScale: 1.075;
        readonly transition: {
            readonly type: "spring";
            readonly stiffness: 360;
            readonly damping: 22;
            readonly mass: 0.76;
        };
    };
};
type CelebrationProviderProps = {
    children: React.ReactNode;
    enabled?: boolean;
    level?: PopRewardLevel;
    reducedMotion?: MotionConfigProps["reducedMotion"];
};
declare function CelebrationProvider({ children, enabled, level, reducedMotion, }: CelebrationProviderProps): React.JSX.Element;
type RewardBurstProps = Omit<React.ComponentProps<"span">, "key"> & {
    rewardKey: React.Key | null;
    level?: PopRewardLevel;
};
declare function RewardBurst({ rewardKey, level, className, children, ...props }: RewardBurstProps): React.JSX.Element;
type SuccessPopProps = Omit<HTMLMotionProps<"div">, "title"> & {
    open: boolean;
    title: React.ReactNode;
    description?: React.ReactNode;
    action?: React.ReactNode;
    level?: PopRewardLevel;
};
declare function SuccessPop({ open, title, description, action, level, className, ...props }: SuccessPopProps): React.JSX.Element;
type AnimatedCounterProps = Omit<React.ComponentProps<"span">, "children"> & {
    value: number;
    format?: (value: number) => React.ReactNode;
    locale?: string | string[];
    level?: PopRewardLevel;
};
declare function AnimatedCounter({ value, format, locale, level, className, ...props }: AnimatedCounterProps): React.JSX.Element;
type ProgressPopProps = Omit<React.ComponentProps<"div">, "children"> & {
    value: number;
    max?: number;
    label?: React.ReactNode;
    rewardKey?: React.Key | null;
    level?: PopRewardLevel;
    showValue?: boolean;
};
declare function ProgressPop({ value, max, label, rewardKey, level, showValue, className, ...props }: ProgressPopProps): React.JSX.Element;
type MilestoneProgressProps = Omit<React.ComponentProps<"div">, "children"> & {
    value: number;
    max?: number;
    label?: React.ReactNode;
    milestones?: readonly number[];
    level?: PopRewardLevel;
    showValue?: boolean;
};
declare function MilestoneProgress({ value, max, label, milestones, level, showValue, className, ...props }: MilestoneProgressProps): React.JSX.Element;
type RewardLoaderStatus = "loading" | "success";
type RewardLoaderProps = Omit<React.ComponentProps<"span">, "children"> & {
    status: RewardLoaderStatus;
    label?: React.ReactNode;
    successLabel?: React.ReactNode;
    level?: PopRewardLevel;
    showLabel?: boolean;
};
declare function RewardLoader({ status, label, successLabel, level, showLabel, className, ...props }: RewardLoaderProps): React.JSX.Element;
type AddToCollectionProps = HTMLMotionProps<"div"> & {
    itemKey: React.Key;
    level?: PopRewardLevel;
};
declare function AddToCollection({ itemKey, level, className, layout, children, ...props }: AddToCollectionProps): React.JSX.Element;

export { AddToCollection, type AddToCollectionProps, AnimatedCounter, type AnimatedCounterProps, CelebrationProvider, type CelebrationProviderProps, MilestoneProgress, type MilestoneProgressProps, type PopRewardLevel, type PopRewardRecipe, ProgressPop, type ProgressPopProps, RewardBurst, type RewardBurstProps, RewardLoader, type RewardLoaderProps, type RewardLoaderStatus, SuccessPop, type SuccessPopProps, popRewardRecipes };
