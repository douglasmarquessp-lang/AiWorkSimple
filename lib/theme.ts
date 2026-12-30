export const THEME_KEY = 'aiws:theme';

/**
 * Runs before first paint: uses the visitor's saved choice, otherwise the
 * device setting. Kept tiny and dependency-free because it is inlined in <head>.
 */
export const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}if(t!=='dark'&&t!=='light'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t})()`;
