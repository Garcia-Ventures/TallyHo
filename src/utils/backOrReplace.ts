import type { Href, ImperativeRouter } from 'expo-router';

// A direct URL or refreshed web modal may be the only entry in the navigator.
export function backOrReplace(router: Pick<ImperativeRouter, 'canGoBack' | 'back' | 'replace'>, fallback: Href = '/') {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace(fallback);
  }
}
