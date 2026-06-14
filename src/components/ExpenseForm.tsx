import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import dayjs, { Dayjs } from 'dayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  MenuItem,
  TextField
} from '@mui/material';
import type { Category, Expense, ExpenseFormValues } from '../types/expense';

type Props = {
  open: boolean;
  categories: Category[];
  expense?: Expense | null;
  onClose: () => void;
  onSubmit: (values: ExpenseFormValues) => void;
};

const defaultValues: ExpenseFormValues = {
  date: dayjs().format('YYYY-MM-DD'),
  itemName: '',
  categoryId: '',
  cost: 0,
  notes: ''
};

export const ExpenseForm = ({ open, categories, expense, onClose, onSubmit }: Props) => {
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ExpenseFormValues>({ defaultValues });

  useEffect(() => {
    if (expense) {
      reset({
        date: expense.date,
        itemName: expense.itemName,
        categoryId: expense.categoryId,
        cost: expense.cost,
        notes: expense.notes ?? ''
      });
    } else {
      reset({ ...defaultValues, categoryId: categories[0]?.id ?? '' });
    }
  }, [categories, expense, open, reset]);

  const submit = handleSubmit((values) => {
    onSubmit({ ...values, cost: Number(values.cost) });
    onClose();
  });

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{expense ? 'Edit Expense' : 'Add Expense'}</DialogTitle>
      <form onSubmit={submit}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Controller
                name="date"
                control={control}
                rules={{ required: 'Date is required' }}
                render={({ field }) => (
                  <DatePicker
                    label="Date"
                    value={field.value ? dayjs(field.value) : null}
                    onChange={(value: Dayjs | null) => field.onChange(value?.format('YYYY-MM-DD') ?? '')}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        error: Boolean(errors.date),
                        helperText: errors.date?.message
                      }
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Cost"
                type="number"
                fullWidth
                inputProps={{ min: 1, step: 1 }}
                {...register('cost', {
                  required: 'Cost is required',
                  valueAsNumber: true,
                  validate: (value) => Number(value) > 0 || 'Cost must be a positive number'
                })}
                error={Boolean(errors.cost)}
                helperText={errors.cost?.message}
              />
            </Grid>
            <Grid item xs={12} sm={7}>
              <TextField
                label="Item name"
                fullWidth
                {...register('itemName', { required: 'Item name is required' })}
                error={Boolean(errors.itemName)}
                helperText={errors.itemName?.message}
              />
            </Grid>
            <Grid item xs={12} sm={5}>
              <TextField
                label="Category"
                select
                fullWidth
                {...register('categoryId', { required: 'Category is required' })}
                error={Boolean(errors.categoryId)}
                helperText={errors.categoryId?.message}
              >
                {categories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField label="Notes" fullWidth multiline minRows={3} {...register('notes')} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {expense ? 'Save Changes' : 'Add Expense'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
