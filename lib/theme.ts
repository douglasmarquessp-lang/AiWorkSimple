export const THEME_KEY = 'aiws:theme';

/**
 * Runs before first paint: uses the visitor's saved choice, otherwise the
 * device setting. Links in the panel's invite and password emails open the home
 * page, so they are sent on to /admin. Kept tiny and dependency-free because it is inlined in <head>.
 */
export const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}if(t!=='dark'&&t!=='light'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t;var h=location.hash;if(/^#(invite|recovery)_token=/.test(h)&&location.pathname!=='/admin'){location.replace('/admin'+h)}})()`;
