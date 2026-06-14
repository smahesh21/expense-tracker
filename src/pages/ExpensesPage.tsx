import { useState } from 'react';
import { Box, Button, Card, CardContent, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Stack, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import type { Category, Expense, ExpenseFilters } from '../types/expense';
import { ExpenseForm } from '../components/ExpenseForm';
import { ExpenseTable } from '../components/ExpenseTable';
import { FiltersBar } from '../components/FiltersBar';
import { useFilteredExpenses } from '../hooks/useFilteredExpenses';

type Props = {
  expenses: Expense[];
  categories: Category[];
  onAdd: (expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdate: (id: string, expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onDelete: (id: string) => void;
};

const defaultFilters: ExpenseFilters = {
  search: '',
  categoryId: '',
  startDate: '',
  endDate: '',
  sortBy: 'date',
  sortDirection: 'desc'
};

export const ExpensesPage = ({ expenses, categories, onAdd, onUpdate, onDelete }: Props) => {
  const [filters, setFilters] = useState(defaultFilters);
  const [formOpen, setFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Expense | null>(null);
  const filteredExpenses = useFilteredExpenses(expenses, filters);

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" gap={2}>
        <Box>
          <Typography variant="h4">Expenses</Typography>
          <Typography color="text.secondary">Add, filter, sort, edit, and delete project or personal expenses.</Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setEditingExpense(null);
            setFormOpen(true);
          }}
        >
          Add Expense
        </Button>
      </Stack>
      <Card>
        <CardContent>
          <FiltersBar filters={filters} categories={categories} onChange={setFilters} />
        </CardContent>
      </Card>
      <ExpenseTable
        expenses={filteredExpenses}
        categories={categories}
        onEdit={(expense) => {
          setEditingExpense(expense);
          setFormOpen(true);
        }}
        onDelete={setDeleteTarget}
      />
      <ExpenseForm
        open={formOpen}
        categories={categories}
        expense={editingExpense}
        onClose={() => setFormOpen(false)}
        onSubmit={(values) => {
          if (editingExpense) onUpdate(editingExpense.id, values);
          else onAdd(values);
        }}
      />
      <Dialog open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)}>
        <DialogTitle>Delete expense?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will permanently remove {deleteTarget?.itemName}. Export a backup first if you need to preserve it.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => {
              if (deleteTarget) onDelete(deleteTarget.id);
              setDeleteTarget(null);
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
};
