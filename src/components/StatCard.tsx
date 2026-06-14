import type { ReactNode } from 'react';
import { Box, Card, CardContent, Typography, alpha, useTheme } from '@mui/material';

type Props = {
  title: string;
  value: string;
  caption: string;
  icon: ReactNode;
  color: string;
};

export const StatCard = ({ title, value, caption, icon, color }: Props) => {
  const theme = useTheme();

  return (
    <Card>
      <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          sx={{
            width: 48,
            height: 48,
            flex: '0 0 auto',
            borderRadius: 2,
            display: 'grid',
            placeItems: 'center',
            color,
            bgcolor: alpha(color, theme.palette.mode === 'light' ? 0.13 : 0.22)
          }}
        >
          {icon}
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="h5" noWrap>
            {value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {caption}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};
