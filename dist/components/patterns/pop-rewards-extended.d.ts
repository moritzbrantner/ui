import * as React from 'react';
import { HTMLMotionProps } from 'motion/react';

type AchievementUnlockProps = HTMLMotionProps<"section"> & {
    open: boolean;
    title: React.ReactNode;
    description?: React.ReactNode;
    icon?: React.ReactNode;
    rewardKey?: React.Key | null;
    action?: React.ReactNode;
};
declare function AchievementUnlock({ open, title, description, icon, rewardKey, action, className, ...props }: AchievementUnlockProps): React.JSX.Element;
type StreakIndicatorProps = React.ComponentProps<"div"> & {
    days: number;
    label?: React.ReactNode;
    best?: number;
};
declare function StreakIndicator({ days, label, best, className, ...props }: StreakIndicatorProps): React.JSX.Element;
type CompletionRingProps = React.ComponentProps<"div"> & {
    value: number;
    max?: number;
    label?: React.ReactNode;
    size?: number;
};
declare function CompletionRing({ value, max, label, size, className, style, ...props }: CompletionRingProps): React.JSX.Element;
type RewardChecklistItem = {
    id: string;
    label: React.ReactNode;
    checked: boolean;
};
type RewardChecklistProps = React.ComponentProps<"div"> & {
    items: readonly RewardChecklistItem[];
    onCheckedChange?: (id: string, checked: boolean) => void;
    title?: React.ReactNode;
};
declare function RewardChecklist({ items, onCheckedChange, title, className, ...props }: RewardChecklistProps): React.JSX.Element;
type ShareSuccessCardProps = React.ComponentProps<"article"> & {
    title: React.ReactNode;
    description?: React.ReactNode;
    preview?: React.ReactNode;
    actions?: React.ReactNode;
};
declare function ShareSuccessCard({ title, description, preview, actions, className, ...props }: ShareSuccessCardProps): React.JSX.Element;
type ReactionBurstProps = React.ComponentProps<"button"> & {
    reaction: React.ReactNode;
    count: number;
    active?: boolean;
};
declare function ReactionBurst({ reaction, count, active, className, children, ...props }: ReactionBurstProps): React.JSX.Element;

export { AchievementUnlock, type AchievementUnlockProps, CompletionRing, type CompletionRingProps, ReactionBurst, type ReactionBurstProps, RewardChecklist, type RewardChecklistItem, type RewardChecklistProps, ShareSuccessCard, type ShareSuccessCardProps, StreakIndicator, type StreakIndicatorProps };
