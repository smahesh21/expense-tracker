import { defaultCategories, sampleExpenses } from '../data';
import type { Category, Expense } from '../types/expense';

const DB_NAME = 'expense-tracker-db';
const STORE = 'app-state';
const VERSION = 1;
const SNAPSHOT_KEY = 'expense-tracker-state';

export type PersistedState = {
  expenses: Expense[];
  categories: Category[];
  savedAt: string;
};

const initialState = (): PersistedState => ({
  expenses: sampleExpenses,
  categories: defaultCategories,
  savedAt: new Date().toISOString()
});

const openDb = (): Promise<IDBDatabase> =>
  new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }

    const request = indexedDB.open(DB_NAME, VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const readIndexedDb = async (): Promise<PersistedState | null> => {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, 'readonly');
    const request = transaction.objectStore(STORE).get(SNAPSHOT_KEY);
    request.onsuccess = () => resolve((request.result as PersistedState | undefined) ?? null);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
  });
};

const writeIndexedDb = async (state: PersistedState): Promise<void> => {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, 'readwrite');
    transaction.objectStore(STORE).put(state, SNAPSHOT_KEY);
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => reject(transaction.error);
  });
};

export const loadState = async (): Promise<PersistedState> => {
  try {
    const indexedDbState = await readIndexedDb();
    if (indexedDbState) return indexedDbState;
  } catch {
    const local = localStorage.getItem(SNAPSHOT_KEY);
    if (local) return JSON.parse(local) as PersistedState;
  }

  return initialState();
};

export const saveState = async (state: Omit<PersistedState, 'savedAt'>): Promise<void> => {
  const payload = { ...state, savedAt: new Date().toISOString() };
  localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(payload));

  try {
    await writeIndexedDb(payload);
  } catch {
    // localStorage remains the fallback persistence layer.
  }
};
