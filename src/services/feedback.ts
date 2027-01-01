import { FEEDBACK_ENDPOINT } from '../constants/config';
import type { validateRequest } from '../games/request';

export interface Feedback {
  category: 'General' | 'Bug' | 'Feature';
  email: string;
  message: string;
  settings: { theme: string; sound: boolean; haptics: boolean; isAdFree?: boolean };
}

type RequestPayload = NonNullable<ReturnType<typeof validateRequest>['payload']>;
export async function sendFeedback(payload: Feedback | RequestPayload) {
  const response = await fetch(FEEDBACK_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...payload, timestamp: new Date().toISOString() }),
  });
  return response.ok;
}
