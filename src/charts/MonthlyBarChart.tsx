import { Box, Typography, useTheme } from '@mui/material';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Expense } from '../types/expense';
import { monthlyChartData } from '../utils/analytics';
import { formatCurrency } from '../utils/format';

type Props = {
  expenses: Expense[];
};

export const MonthlyBarChart = ({ expenses }: Props) => {
  const theme = useTheme();
  const data = monthlyChartData(expenses);

  return (
    <Box sx={{ height: 320 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Monthly Expenses
      </Typography>
      <ResponsiveContainer width="100%" height="88%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
          <XAxis dataKey="month" tick={{ fill: theme.palette.text.secondary, fontSize: 12 }} />
          <YAxis tickFormatter={(value) => `${Math.round(Number(value) / 1000)}k`} tick={{ fill: theme.palette.text.secondary, fontSize: 12 }} />
          <Tooltip
            formatter={(value) => formatCurrency(Number(value))}
            contentStyle={{
              background: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 8
            }}
          />
          <Bar dataKey="amount" fill="#1f7a8c" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};
