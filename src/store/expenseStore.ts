import { create } from 'zustand';
import { defaultCategories } from '../data';
import type { TranslationKey } from '../i18n';
import { loadState, saveState, type PersistedState } from '../services/storage';
import type { Category, Expense, ExpenseFormValues } from '../types/expense';

type ToastState = {
  open: boolean;
  messageKey: TranslationKey;
  severity: 'success' | 'info' | 'warning' | 'error';
};

type ExpenseStore = {
  expenses: Expense[];
  categories: Category[];
  loading: boolean;
  toast: ToastState;
  initialize: () => Promise<void>;
  addExpense: (expense: ExpenseFormValues) => void;
  updateExpense: (id: string, expense: ExpenseFormValues) => void;
  deleteExpense: (id: string) => void;
  addCategory: (category: Omit<Category, 'id'>) => void;
  deleteCategory: (id: string) => void;
  importState: (state: Pick<PersistedState, 'expenses' | 'categories'>) => void;
  closeToast: () => void;
};

const createId = () => crypto.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;

const persist = (expenses: Expense[], categories: Category[]) => {
  void saveState({ expenses, categories });
};

export const useExpenseStore = create<ExpenseStore>((set, get) => ({
  expenses: [],
  categories: defaultCategories,
  loading: true,
  toast: { open: false, messageKey: 'expenseAdded', severity: 'info' },

  initialize: async () => {
    const state = await loadState();
    set({ expenses: state.expenses, categories: state.categories, loading: false });
  },

  addExpense: (expense) => {
    const now = new Date().toISOString();
    const nextExpense: Expense = {
      ...expense,
      id: createId(),
      cost: Number(expense.cost),
      createdAt: now,
      updatedAt: now
    };
    const expenses = [nextExpense, ...get().expenses];
    set({ expenses, toast: { open: true, messageKey: 'expenseAdded', severity: 'success' } });
    persist(expenses, get().categories);
  },

  updateExpense: (id, expense) => {
    const expenses = get().expenses.map((item) =>
      item.id === id
        ? { ...item, ...expense, cost: Number(expense.cost), updatedAt: new Date().toISOString() }
        : item
    );
    set({ expenses, toast: { open: true, messageKey: 'expenseUpdated', severity: 'success' } });
    persist(expenses, get().categories);
  },

  deleteExpense: (id) => {
    const expenses = get().expenses.filter((expense) => expense.id !== id);
    set({ expenses, toast: { open: true, messageKey: 'expenseDeleted', severity: 'warning' } });
    persist(expenses, get().categories);
  },

  addCategory: (category) => {
    const categories = [...get().categories, { ...category, id: createId() }];
    set({ categories, toast: { open: true, messageKey: 'categoryCreated', severity: 'success' } });
    persist(get().expenses, categories);
  },

  deleteCategory: (id) => {
    const categories = get().categories.filter((category) => category.id !== id);
    set({ categories, toast: { open: true, messageKey: 'categoryDeleted', severity: 'warning' } });
    persist(get().expenses, categories);
  },

  importState: (state) => {
    set({
      expenses: state.expenses,
      categories: state.categories,
      toast: { open: true, messageKey: 'backupImported', severity: 'success' }
    });
    persist(state.expenses, state.categories);
  },

  closeToast: () => set((state) => ({ toast: { ...state.toast, open: false } }))
}));
