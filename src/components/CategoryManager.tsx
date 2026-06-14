import { useState } from 'react';
import { Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Grid, IconButton, Stack, TextField, Tooltip, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { translateDefaultCategory, type Language, type TFunction } from '../i18n';
import { useExpenseStore } from '../store/expenseStore';

type Props = {
  language: Language;
  t: TFunction;
};

export const CategoryManager = ({ language, t }: Props) => {
  const categories = useExpenseStore((state) => state.categories);
  const expenses = useExpenseStore((state) => state.expenses);
  const addCategory = useExpenseStore((state) => state.addCategory);
  const deleteCategory = useExpenseStore((state) => state.deleteCategory);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [budget, setBudget] = useState('');
  const [color, setColor] = useState('#1f7a8c');

  const submit = () => {
    if (!name.trim()) return;
    addCategory({ name: name.trim(), color, budget: budget ? Number(budget) : undefined });
    setName('');
    setBudget('');
    setColor('#1f7a8c');
    setOpen(false);
  };

  return (
    <Box>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
        <Box>
          <Typography variant="h6">{t('categories')}</Typography>
          <Typography variant="body2" color="text.secondary">
            {t('manageCategoriesDescription')}
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
          {t('add')}
        </Button>
      </Stack>
      <Grid container spacing={1}>
        {categories.map((category) => {
          const inUse = expenses.some((expense) => expense.categoryId === category.id);
          return (
            <Grid item xs={12} sm={6} md={4} key={category.id}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ p: 1.25, border: 1, borderColor: 'divider', borderRadius: 2 }}>
                <Chip label={translateDefaultCategory(category.id, category.name, language)} sx={{ bgcolor: category.color, color: '#fff', fontWeight: 800 }} />
                <Tooltip title={inUse ? t('categoryHasExpenses') : t('delete')}>
                  <span>
                    <IconButton disabled={inUse} color="error" aria-label={`${t('delete')} ${category.name}`} onClick={() => deleteCategory(category.id)}>
                      <DeleteOutlineIcon />
                    </IconButton>
                  </span>
                </Tooltip>
              </Stack>
            </Grid>
          );
        })}
      </Grid>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{t('addCategory')}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label={t('name')} value={name} onChange={(event) => setName(event.target.value)} fullWidth autoFocus />
            <TextField label={t('monthlyBudget')} type="number" value={budget} onChange={(event) => setBudget(event.target.value)} fullWidth />
            <TextField label={t('color')} type="color" value={color} onChange={(event) => setColor(event.target.value)} fullWidth />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setOpen(false)}>{t('cancel')}</Button>
          <Button variant="contained" onClick={submit}>
            {t('save')}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
