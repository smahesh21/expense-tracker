export type Category = {
  id: string;
  name: string;
  color: string;
  budget?: number;
};

export type Expense = {
  id: string;
  date: string;
  itemName: string;
  categoryId: string;
  cost: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type ExpenseFormValues = {
  date: string;
  itemName: string;
  categoryId: string;
  cost: number;
  notes?: string;
};

export type ExpenseFilters = {
  search: string;
  categoryId: string;
  startDate: string;
  endDate: string;
  sortBy: 'date' | 'cost';
  sortDirection: 'asc' | 'desc';
};
