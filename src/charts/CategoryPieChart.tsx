import { Box, Typography, useTheme } from '@mui/material';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { Category, Expense } from '../types/expense';
import { categoryChartData } from '../utils/analytics';
import { formatCurrency } from '../utils/format';

type Props = {
  expenses: Expense[];
  categories: Category[];
};

export const CategoryPieChart = ({ expenses, categories }: Props) => {
  const theme = useTheme();
  const data = categoryChartData(expenses, categories);

  return (
    <Box sx={{ height: 320 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Category Spending
      </Typography>
      <ResponsiveContainer width="100%" height="88%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="52%" outerRadius="78%" paddingAngle={3}>
            {data.map((item) => (
              <Cell key={item.name} fill={item.fill} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => formatCurrency(Number(value))}
            contentStyle={{
              background: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 8
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  );
};
