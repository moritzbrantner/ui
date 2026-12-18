type HotkeyModifier = "alt" | "ctrl" | "meta" | "mod" | "shift";
type HotkeyCombination = string | {
    key: string;
    modifiers?: readonly HotkeyModifier[];
};

export type { HotkeyCombination as H };
