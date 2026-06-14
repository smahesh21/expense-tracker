import { useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { translateDefaultCategory, type Language, type TFunction } from '../i18n';
import type { Category, Expense } from '../types/expense';
import { formatCurrency, formatDate } from '../utils/format';
import { getCategoryColor, getCategoryName } from '../utils/analytics';
import { EmptyState } from './EmptyState';

type Props = {
  expenses: Expense[];
  categories: Category[];
  language: Language;
  t: TFunction;
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
};

export const ExpenseTable = ({ expenses, categories, language, t, onEdit, onDelete }: Props) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(8);

  const visibleRows = useMemo(
    () => expenses.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [expenses, page, rowsPerPage]
  );

  if (!expenses.length) {
    return <EmptyState title={t('noExpensesFound')} message={t('noExpensesFoundMessage')} />;
  }

  if (isMobile) {
    return (
      <Stack spacing={1.5}>
        {visibleRows.map((expense) => (
          <Card key={expense.id}>
            <CardContent>
              <Stack direction="row" alignItems="flex-start" justifyContent="space-between" gap={1}>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="subtitle1" fontWeight={800}>
                    {expense.itemName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {formatDate(expense.date, language)}
                  </Typography>
                </Box>
                <Typography variant="subtitle1" fontWeight={900} color="primary">
                  {formatCurrency(expense.cost, language)}
                </Typography>
              </Stack>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 1.5 }}>
                <Chip
                  size="small"
                  label={translateDefaultCategory(expense.categoryId, getCategoryName(expense.categoryId, categories, t('uncategorized')), language)}
                  sx={{
                    bgcolor: getCategoryColor(expense.categoryId, categories),
                    color: '#fff',
                    fontWeight: 700
                  }}
                />
                <Box>
                  <Tooltip title={t('edit')}>
                    <IconButton aria-label={`${t('edit')} ${expense.itemName}`} onClick={() => onEdit(expense)}>
                      <EditOutlinedIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title={t('delete')}>
                    <IconButton aria-label={`${t('delete')} ${expense.itemName}`} color="error" onClick={() => onDelete(expense)}>
                      <DeleteOutlineIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Stack>
              {expense.notes && (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {expense.notes}
                </Typography>
              )}
            </CardContent>
          </Card>
        ))}
        <TablePagination
          component="div"
          count={expenses.length}
          page={page}
          onPageChange={(_, nextPage) => setPage(nextPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(Number(event.target.value));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 8, 15]}
        />
      </Stack>
    );
  }

  return (
    <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: 590 }}>
        <Table stickyHeader aria-label={t('expenses')}>
          <TableHead>
            <TableRow>
              <TableCell>{t('date')}</TableCell>
              <TableCell>{t('itemName')}</TableCell>
              <TableCell>{t('category')}</TableCell>
              <TableCell align="right">{t('cost')}</TableCell>
              <TableCell>{t('notes')}</TableCell>
              <TableCell align="right">{t('actions')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleRows.map((expense) => (
              <TableRow hover key={expense.id}>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(expense.date, language)}</TableCell>
                <TableCell>
                  <Typography fontWeight={700}>{expense.itemName}</Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    label={translateDefaultCategory(expense.categoryId, getCategoryName(expense.categoryId, categories, t('uncategorized')), language)}
                    sx={{
                      bgcolor: getCategoryColor(expense.categoryId, categories),
                      color: '#fff',
                      fontWeight: 700
                    }}
                  />
                </TableCell>
                <TableCell align="right">
                  <Typography fontWeight={800}>{formatCurrency(expense.cost, language)}</Typography>
                </TableCell>
                <TableCell sx={{ maxWidth: 280 }}>
                  <Typography variant="body2" noWrap color="text.secondary">
                    {expense.notes || t('noNotes')}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Tooltip title={t('edit')}>
                    <IconButton aria-label={`${t('edit')} ${expense.itemName}`} onClick={() => onEdit(expense)}>
                      <EditOutlinedIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title={t('delete')}>
                    <IconButton aria-label={`${t('delete')} ${expense.itemName}`} color="error" onClick={() => onDelete(expense)}>
                      <DeleteOutlineIcon />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={expenses.length}
        page={page}
        onPageChange={(_, nextPage) => setPage(nextPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(Number(event.target.value));
          setPage(0);
        }}
        rowsPerPageOptions={[8, 15, 25]}
      />
    </Paper>
  );
};
