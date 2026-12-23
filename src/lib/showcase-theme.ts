export const showcaseThemeStorageKey = "moritzbrantner-theme";

/**
 * Inline script that applies the stored or system theme before first paint.
 * Static sites on one origin share the stored choice.
 */
export const showcaseThemeScript = `(()=>{let t;try{t=localStorage.getItem(${JSON.stringify(showcaseThemeStorageKey)})}catch{}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";const r=document.documentElement;r.classList.toggle("dark",t==="dark");r.style.colorScheme=t})()`;
