/** Actions the bottom bar can trigger on the homepage, also usable as URL hashes (/#search, /#saved). */
export type HomeAction = 'search' | 'saved';

export const HOME_ACTION_EVENT = 'aiws:home-action';

export function isHomeAction(value: unknown): value is HomeAction {
  return value === 'search' || value === 'saved';
}

export function sendHomeAction(action: HomeAction) {
  window.dispatchEvent(new CustomEvent<HomeAction>(HOME_ACTION_EVENT, { detail: action }));
}
