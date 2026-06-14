import dayjs from 'dayjs';
import { translateDefaultCategory, type Language } from '../i18n';
import type { Category, Expense } from '../types/expense';
import { formatMonth, formatShortDate } from './format';

export const getCategoryName = (categoryId: string, categories: Category[], fallback = 'Uncategorized') =>
  categories.find((category) => category.id === categoryId)?.name ?? fallback;

export const getCategoryColor = (categoryId: string, categories: Category[]) =>
  categories.find((category) => category.id === categoryId)?.color ?? '#607d8b';

export const getDashboardStats = (expenses: Expense[]) => {
  const now = dayjs();
  const total = expenses.reduce((sum, expense) => sum + expense.cost, 0);
  const monthly = expenses
    .filter((expense) => dayjs(expense.date).isSame(now, 'month'))
    .reduce((sum, expense) => sum + expense.cost, 0);
  const weekly = expenses
    .filter((expense) => dayjs(expense.date).isAfter(now.subtract(7, 'day')))
    .reduce((sum, expense) => sum + expense.cost, 0);
  const highest = expenses.reduce<Expense | null>(
    (max, expense) => (!max || expense.cost > max.cost ? expense : max),
    null
  );

  return { total, monthly, weekly, highest };
};

export const categoryChartData = (expenses: Expense[], categories: Category[], language: Language = 'en') =>
  categories
    .map((category) => ({
      name: translateDefaultCategory(category.id, category.name, language),
      value: expenses
        .filter((expense) => expense.categoryId === category.id)
        .reduce((sum, expense) => sum + expense.cost, 0),
      fill: category.color
    }))
    .filter((item) => item.value > 0);

export const monthlyChartData = (expenses: Expense[], language: Language = 'en') => {
  const buckets = new Map<string, { amount: number; timestamp: number }>();
  expenses.forEach((expense) => {
    const key = dayjs(expense.date).format('YYYY-MM');
    const bucket = buckets.get(key) ?? { amount: 0, timestamp: dayjs(expense.date).startOf('month').valueOf() };
    buckets.set(key, { ...bucket, amount: bucket.amount + expense.cost });
  });

  return Array.from(buckets.entries())
    .map(([month, bucket]) => ({ month: formatMonth(`${month}-01`, language), amount: bucket.amount, timestamp: bucket.timestamp }))
    .sort((a, b) => a.timestamp - b.timestamp);
};

export const trendChartData = (expenses: Expense[], language: Language = 'en') => {
  const buckets = new Map<string, number>();
  expenses.forEach((expense) => {
    buckets.set(expense.date, (buckets.get(expense.date) ?? 0) + expense.cost);
  });

  return Array.from(buckets.entries())
    .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
    .map(([date, amount]) => ({ date: formatShortDate(date, language), amount }));
};
