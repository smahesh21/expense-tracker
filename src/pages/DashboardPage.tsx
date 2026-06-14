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
import { translateDefaultCategory, type Language, type TFunction } from '../i18n';
import { formatCurrency, formatDate } from '../utils/format';
import { getCategoryName, getDashboardStats } from '../utils/analytics';

type Props = {
  expenses: Expense[];
  categories: Category[];
  language: Language;
  t: TFunction;
};

export const DashboardPage = ({ expenses, categories, language, t }: Props) => {
  const stats = getDashboardStats(expenses);
  const recent = [...expenses].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4">{t('dashboard')}</Typography>
        <Typography color="text.secondary">{t('dashboardSubtitle')}</Typography>
      </Box>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} xl={3}>
          <StatCard title={t('totalExpenditure')} value={formatCurrency(stats.total, language)} caption={t('recordedExpenses', { count: expenses.length })} icon={<AccountBalanceWalletIcon />} color="#1f7a8c" />
        </Grid>
        <Grid item xs={12} sm={6} xl={3}>
          <StatCard title={t('thisMonth')} value={formatCurrency(stats.monthly, language)} caption={t('currentMonthOutflow')} icon={<CalendarMonthIcon />} color="#2a9d8f" />
        </Grid>
        <Grid item xs={12} sm={6} xl={3}>
          <StatCard title={t('last7Days')} value={formatCurrency(stats.weekly, language)} caption={t('weeklyExpenditure')} icon={<TrendingUpIcon />} color="#5c6bc0" />
        </Grid>
        <Grid item xs={12} sm={6} xl={3}>
          <StatCard
            title={t('highestExpense')}
            value={stats.highest ? formatCurrency(stats.highest.cost, language) : formatCurrency(0, language)}
            caption={stats.highest?.itemName ?? t('noExpensesYet')}
            icon={<WarningAmberIcon />}
            color="#e76f51"
          />
        </Grid>
      </Grid>
      <Grid container spacing={2}>
        <Grid item xs={12} xl={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <CategoryPieChart expenses={expenses} categories={categories} language={language} t={t} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} xl={8}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <MonthlyBarChart expenses={expenses} language={language} t={t} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={7}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <TrendLineChart expenses={expenses} language={language} t={t} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={5}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>
                {t('recentActivity')}
              </Typography>
              <List disablePadding>
                {recent.map((expense) => (
                  <ListItem key={expense.id} disableGutters divider>
                    <ListItemText
                      primary={expense.itemName}
                      secondary={`${formatDate(expense.date, language)} - ${translateDefaultCategory(expense.categoryId, getCategoryName(expense.categoryId, categories, t('uncategorized')), language)}`}
                      primaryTypographyProps={{ fontWeight: 800 }}
                    />
                    <Typography fontWeight={900}>{formatCurrency(expense.cost, language)}</Typography>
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
