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
import type { Category, Expense } from '../types/expense';
import { formatCurrency, formatDate } from '../utils/format';
import { getCategoryColor, getCategoryName } from '../utils/analytics';
import { EmptyState } from './EmptyState';

type Props = {
  expenses: Expense[];
  categories: Category[];
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
};

export const ExpenseTable = ({ expenses, categories, onEdit, onDelete }: Props) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(8);

  const visibleRows = useMemo(
    () => expenses.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [expenses, page, rowsPerPage]
  );

  if (!expenses.length) {
    return <EmptyState title="No expenses found" message="Try changing filters or add a new expense to get started." />;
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
                    {formatDate(expense.date)}
                  </Typography>
                </Box>
                <Typography variant="subtitle1" fontWeight={900} color="primary">
                  {formatCurrency(expense.cost)}
                </Typography>
              </Stack>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 1.5 }}>
                <Chip
                  size="small"
                  label={getCategoryName(expense.categoryId, categories)}
                  sx={{
                    bgcolor: getCategoryColor(expense.categoryId, categories),
                    color: '#fff',
                    fontWeight: 700
                  }}
                />
                <Box>
                  <Tooltip title="Edit">
                    <IconButton aria-label={`Edit ${expense.itemName}`} onClick={() => onEdit(expense)}>
                      <EditOutlinedIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton aria-label={`Delete ${expense.itemName}`} color="error" onClick={() => onDelete(expense)}>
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
        <Table stickyHeader aria-label="Expense list">
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Item Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell align="right">Cost</TableCell>
              <TableCell>Notes</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleRows.map((expense) => (
              <TableRow hover key={expense.id}>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(expense.date)}</TableCell>
                <TableCell>
                  <Typography fontWeight={700}>{expense.itemName}</Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    label={getCategoryName(expense.categoryId, categories)}
                    sx={{
                      bgcolor: getCategoryColor(expense.categoryId, categories),
                      color: '#fff',
                      fontWeight: 700
                    }}
                  />
                </TableCell>
                <TableCell align="right">
                  <Typography fontWeight={800}>{formatCurrency(expense.cost)}</Typography>
                </TableCell>
                <TableCell sx={{ maxWidth: 280 }}>
                  <Typography variant="body2" noWrap color="text.secondary">
                    {expense.notes || 'No notes'}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Edit">
                    <IconButton aria-label={`Edit ${expense.itemName}`} onClick={() => onEdit(expense)}>
                      <EditOutlinedIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton aria-label={`Delete ${expense.itemName}`} color="error" onClick={() => onDelete(expense)}>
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
