import { Box, Card, CardContent, Grid, List, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import type { Category, Expense } from '../types/expense';
import { CategoryPieChart } from '../charts/CategoryPieChart';
import { MonthlyBarChart } from '../charts/MonthlyBarChart';
import { TrendLineChart } from '../charts/TrendLineChart';
import { StatCard } from '../components/StatCard';
import { formatCurrency, formatDate } from '../utils/format';
import { getCategoryName, getDashboardStats } from '../utils/analytics';

type Props = {
  expenses: Expense[];
  categories: Category[];
};

export const DashboardPage = ({ expenses, categories }: Props) => {
  const stats = getDashboardStats(expenses);
  const recent = [...expenses].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4">Dashboard</Typography>
        <Typography color="text.secondary">Track every rupee across construction, personal, business, travel, or any project.</Typography>
      </Box>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} xl={3}>
          <StatCard title="Total Expenditure" value={formatCurrency(stats.total)} caption={`${expenses.length} recorded expenses`} icon={<AccountBalanceWalletIcon />} color="#1f7a8c" />
        </Grid>
        <Grid item xs={12} sm={6} xl={3}>
          <StatCard title="This Month" value={formatCurrency(stats.monthly)} caption="Current month outflow" icon={<CalendarMonthIcon />} color="#2a9d8f" />
        </Grid>
        <Grid item xs={12} sm={6} xl={3}>
          <StatCard title="Last 7 Days" value={formatCurrency(stats.weekly)} caption="Weekly expenditure" icon={<TrendingUpIcon />} color="#5c6bc0" />
        </Grid>
        <Grid item xs={12} sm={6} xl={3}>
          <StatCard
            title="Highest Expense"
            value={stats.highest ? formatCurrency(stats.highest.cost) : formatCurrency(0)}
            caption={stats.highest?.itemName ?? 'No expenses yet'}
            icon={<WarningAmberIcon />}
            color="#e76f51"
          />
        </Grid>
      </Grid>
      <Grid container spacing={2}>
        <Grid item xs={12} xl={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <CategoryPieChart expenses={expenses} categories={categories} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} xl={8}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <MonthlyBarChart expenses={expenses} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={7}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <TrendLineChart expenses={expenses} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={5}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>
                Recent Activity
              </Typography>
              <List disablePadding>
                {recent.map((expense) => (
                  <ListItem key={expense.id} disableGutters divider>
                    <ListItemText
                      primary={expense.itemName}
                      secondary={`${formatDate(expense.date)} · ${getCategoryName(expense.categoryId, categories)}`}
                      primaryTypographyProps={{ fontWeight: 800 }}
                    />
                    <Typography fontWeight={900}>{formatCurrency(expense.cost)}</Typography>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  );
};
