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
import type { Category, ExpenseFilters } from '../types/expense';

type Props = {
  filters: ExpenseFilters;
  categories: Category[];
  onChange: (filters: ExpenseFilters) => void;
};

export const FiltersBar = ({ filters, categories, onChange }: Props) => {
  const update = (patch: Partial<ExpenseFilters>) => onChange({ ...filters, ...patch });

  return (
    <Grid container spacing={1.5} alignItems="center">
      <Grid item xs={12} md={3}>
        <TextField
          fullWidth
          label="Search item"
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
        <TextField fullWidth select label="Category" value={filters.categoryId} onChange={(event) => update({ categoryId: event.target.value })}>
          <MenuItem value="">All categories</MenuItem>
          {categories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
              {category.name}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={6} md={2}>
        <TextField fullWidth type="date" label="From" value={filters.startDate} onChange={(event) => update({ startDate: event.target.value })} InputLabelProps={{ shrink: true }} />
      </Grid>
      <Grid item xs={6} md={2}>
        <TextField fullWidth type="date" label="To" value={filters.endDate} onChange={(event) => update({ endDate: event.target.value })} InputLabelProps={{ shrink: true }} />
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
          <ToggleButton value="date-desc">Newest</ToggleButton>
          <ToggleButton value="cost-desc">High</ToggleButton>
          <ToggleButton value="cost-asc">Low</ToggleButton>
        </ToggleButtonGroup>
      </Grid>
      <Grid item xs={12} sm={5} md={1}>
        <Button
          fullWidth
          startIcon={<RestartAltIcon />}
          onClick={() => onChange({ search: '', categoryId: '', startDate: '', endDate: '', sortBy: 'date', sortDirection: 'desc' })}
        >
          Reset
        </Button>
      </Grid>
    </Grid>
  );
};
