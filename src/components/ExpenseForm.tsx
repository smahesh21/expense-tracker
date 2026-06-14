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
import { translateDefaultCategory, type Language, type TFunction } from '../i18n';
import type { Category, Expense, ExpenseFormValues } from '../types/expense';

type Props = {
  open: boolean;
  categories: Category[];
  expense?: Expense | null;
  language: Language;
  t: TFunction;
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

export const ExpenseForm = ({ open, categories, expense, language, t, onClose, onSubmit }: Props) => {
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
      <DialogTitle>{expense ? t('editExpense') : t('addExpense')}</DialogTitle>
      <form onSubmit={submit}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Controller
                name="date"
                control={control}
                rules={{ required: t('dateRequired') }}
                render={({ field }) => (
                  <DatePicker
                    label={t('date')}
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
                label={t('cost')}
                type="number"
                fullWidth
                inputProps={{ min: 1, step: 1 }}
                {...register('cost', {
                  required: t('costRequired'),
                  valueAsNumber: true,
                  validate: (value) => Number(value) > 0 || t('costPositive')
                })}
                error={Boolean(errors.cost)}
                helperText={errors.cost?.message}
              />
            </Grid>
            <Grid item xs={12} sm={7}>
              <TextField
                label={t('itemName')}
                fullWidth
                {...register('itemName', { required: t('itemNameRequired') })}
                error={Boolean(errors.itemName)}
                helperText={errors.itemName?.message}
              />
            </Grid>
            <Grid item xs={12} sm={5}>
              <TextField
                label={t('category')}
                select
                fullWidth
                {...register('categoryId', { required: t('categoryRequired') })}
                error={Boolean(errors.categoryId)}
                helperText={errors.categoryId?.message}
              >
                {categories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {translateDefaultCategory(category.id, category.name, language)}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField label={t('notes')} fullWidth multiline minRows={3} {...register('notes')} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={onClose}>{t('cancel')}</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {expense ? t('saveChanges') : t('addExpense')}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
