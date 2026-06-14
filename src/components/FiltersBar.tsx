import {
  Button,
  Grid,
  InputAdornment,
  MenuItem,
  TextField,
  ToggleButton,
  ToggleButtonGroup
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { translateDefaultCategory, type Language, type TFunction } from '../i18n';
import type { Category, ExpenseFilters } from '../types/expense';

type Props = {
  filters: ExpenseFilters;
  categories: Category[];
  onChange: (filters: ExpenseFilters) => void;
  language: Language;
  t: TFunction;
};

export const FiltersBar = ({ filters, categories, onChange, language, t }: Props) => {
  const update = (patch: Partial<ExpenseFilters>) => onChange({ ...filters, ...patch });

  return (
    <Grid container spacing={1.5} alignItems="center">
      <Grid item xs={12} md={3}>
        <TextField
          fullWidth
          label={t('searchItem')}
          value={filters.search}
          onChange={(event) => update({ search: event.target.value })}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={2}>
        <TextField fullWidth select label={t('category')} value={filters.categoryId} onChange={(event) => update({ categoryId: event.target.value })}>
          <MenuItem value="">{t('allCategories')}</MenuItem>
          {categories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
              {translateDefaultCategory(category.id, category.name, language)}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={6} md={2}>
        <TextField fullWidth type="date" label={t('from')} value={filters.startDate} onChange={(event) => update({ startDate: event.target.value })} InputLabelProps={{ shrink: true }} />
      </Grid>
      <Grid item xs={6} md={2}>
        <TextField fullWidth type="date" label={t('to')} value={filters.endDate} onChange={(event) => update({ endDate: event.target.value })} InputLabelProps={{ shrink: true }} />
      </Grid>
      <Grid item xs={12} sm={7} md={2}>
        <ToggleButtonGroup
          fullWidth
          exclusive
          value={`${filters.sortBy}-${filters.sortDirection}`}
          onChange={(_, value) => {
            if (!value) return;
            const [sortBy, sortDirection] = String(value).split('-') as [ExpenseFilters['sortBy'], ExpenseFilters['sortDirection']];
            update({ sortBy, sortDirection });
          }}
          size="small"
        >
          <ToggleButton value="date-desc">{t('newest')}</ToggleButton>
          <ToggleButton value="cost-desc">{t('high')}</ToggleButton>
          <ToggleButton value="cost-asc">{t('low')}</ToggleButton>
        </ToggleButtonGroup>
      </Grid>
      <Grid item xs={12} sm={5} md={1}>
        <Button
          fullWidth
          startIcon={<RestartAltIcon />}
          onClick={() => onChange({ search: '', categoryId: '', startDate: '', endDate: '', sortBy: 'date', sortDirection: 'desc' })}
        >
          {t('reset')}
        </Button>
      </Grid>
    </Grid>
  );
};
