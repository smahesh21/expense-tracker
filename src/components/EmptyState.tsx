import type { ReactNode } from 'react';
import { Button, Paper, Typography } from '@mui/material';

type Props = {
  title: string;
  message: string;
  action?: ReactNode;
};

export const EmptyState = ({ title, message, action }: Props) => (
  <Paper
    variant="outlined"
    sx={{
      py: 7,
      px: 3,
      textAlign: 'center',
      borderStyle: 'dashed',
      bgcolor: 'background.paper'
    }}
  >
    <Typography variant="h6">{title}</Typography>
    <Typography color="text.secondary" sx={{ mt: 1, mb: action ? 2 : 0 }}>
      {message}
    </Typography>
    {typeof action === 'string' ? <Button variant="contained">{action}</Button> : action}
  </Paper>
);
