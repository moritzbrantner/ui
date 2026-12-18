import { H as HotkeyCombination } from './hotkey-shortcuts-CLZ51tj4.js';

type HotkeyHintProps = {
    /**
     * Hotkey used for visibility matching. If children are omitted, this value is
     * also formatted as the visible label.
     */
    shortcut?: HotkeyCombination;
    /**
     * Keep the shortcut visible regardless of pressed modifiers.
     */
    alwaysShowShortcut?: boolean;
};

export type { HotkeyHintProps as H };
