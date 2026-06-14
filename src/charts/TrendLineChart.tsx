import { Box, Typography, useTheme } from '@mui/material';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Expense } from '../types/expense';
import { trendChartData } from '../utils/analytics';
import { formatCurrency } from '../utils/format';
import type { Language, TFunction } from '../i18n';

type Props = {
  expenses: Expense[];
  language: Language;
  t: TFunction;
};

export const TrendLineChart = ({ expenses, language, t }: Props) => {
  const theme = useTheme();
  const data = trendChartData(expenses, language);

  return (
    <Box sx={{ height: 320 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        {t('expenseTrend')}
      </Typography>
      <ResponsiveContainer width="100%" height="88%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
          <XAxis dataKey="date" tick={{ fill: theme.palette.text.secondary, fontSize: 12 }} />
          <YAxis tickFormatter={(value) => `${Math.round(Number(value) / 1000)}k`} tick={{ fill: theme.palette.text.secondary, fontSize: 12 }} />
          <Tooltip
            formatter={(value) => formatCurrency(Number(value), language)}
            contentStyle={{
              background: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 8
            }}
          />
          <Line type="monotone" dataKey="amount" stroke="#e76f51" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};
