import AsyncStorage from '@react-native-async-storage/async-storage';

import { logError } from '../utils/logger';
import { createStorage, STORAGE_KEY_LIST } from './storage-core';
import { createMemoryDriver, type StorageDriver } from './storage-driver';

const memory = createMemoryDriver();
const changedDuringHydration = new Set<string>();
let hydrated = false;
let hydratePromise: Promise<void> | null = null;

function persistingDriver(): StorageDriver {
  return {
    getItem: (key) => memory.getItem(key),
    setItem: (key, value) => {
      if (!hydrated) changedDuringHydration.add(key);
      memory.setItem(key, value);
      void AsyncStorage.setItem(key, value).catch((error: unknown) => {
        logError('Failed to persist storage key', error);
      });
    },
    removeItem: (key) => {
      if (!hydrated) changedDuringHydration.add(key);
      memory.removeItem(key);
      void AsyncStorage.removeItem(key).catch((error: unknown) => {
        logError('Failed to remove storage key', error);
      });
    },
  };
}

export const storage = createStorage(persistingDriver(), () => hydrated);

/** Early writes and removals already go to disk. Never replay a stale snapshot over them. */
export async function hydrateStorage(): Promise<void> {
  if (!hydratePromise) {
    hydratePromise = (async () => {
      try {
        const stored = await AsyncStorage.getMany([...STORAGE_KEY_LIST]);
        for (const key of STORAGE_KEY_LIST) {
          const value = stored[key];
          if (typeof value === 'string' && !changedDuringHydration.has(key)) {
            if (!hydrated) changedDuringHydration.add(key);
            memory.setItem(key, value);
          }
        }
      } catch (error) {
        logError('Failed to hydrate storage', error);
      } finally {
        changedDuringHydration.clear();
        hydrated = true;
      }
    })();
  }
  await hydratePromise;
}
