import { useMemo } from 'react';
import dayjs from 'dayjs';
import type { Expense, ExpenseFilters } from '../types/expense';

export const useFilteredExpenses = (expenses: Expense[], filters: ExpenseFilters) =>
  useMemo(() => {
    const filtered = expenses.filter((expense) => {
      const matchesSearch = expense.itemName.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCategory = !filters.categoryId || expense.categoryId === filters.categoryId;
      const matchesStart = !filters.startDate || dayjs(expense.date).isAfter(dayjs(filters.startDate).subtract(1, 'day'));
      const matchesEnd = !filters.endDate || dayjs(expense.date).isBefore(dayjs(filters.endDate).add(1, 'day'));
      return matchesSearch && matchesCategory && matchesStart && matchesEnd;
    });

    return filtered.sort((a, b) => {
      const aValue = filters.sortBy === 'cost' ? a.cost : dayjs(a.date).valueOf();
      const bValue = filters.sortBy === 'cost' ? b.cost : dayjs(b.date).valueOf();
      return filters.sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    });
  }, [expenses, filters]);
