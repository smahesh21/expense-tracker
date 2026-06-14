import dayjs from 'dayjs';
import type { Category, Expense } from '../types/expense';

export const getCategoryName = (categoryId: string, categories: Category[]) =>
  categories.find((category) => category.id === categoryId)?.name ?? 'Uncategorized';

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

export const categoryChartData = (expenses: Expense[], categories: Category[]) =>
  categories
    .map((category) => ({
      name: category.name,
      value: expenses
        .filter((expense) => expense.categoryId === category.id)
        .reduce((sum, expense) => sum + expense.cost, 0),
      fill: category.color
    }))
    .filter((item) => item.value > 0);

export const monthlyChartData = (expenses: Expense[]) => {
  const buckets = new Map<string, number>();
  expenses.forEach((expense) => {
    const month = dayjs(expense.date).format('MMM YYYY');
    buckets.set(month, (buckets.get(month) ?? 0) + expense.cost);
  });

  return Array.from(buckets.entries())
    .map(([month, amount]) => ({ month, amount, timestamp: dayjs(month, 'MMM YYYY').valueOf() }))
    .sort((a, b) => a.timestamp - b.timestamp);
};

export const trendChartData = (expenses: Expense[]) => {
  const buckets = new Map<string, number>();
  expenses.forEach((expense) => {
    const date = dayjs(expense.date).format('DD MMM');
    buckets.set(date, (buckets.get(date) ?? 0) + expense.cost);
  });

  return Array.from(buckets.entries()).map(([date, amount]) => ({ date, amount }));
};
