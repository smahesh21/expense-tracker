import { Alert, Snackbar } from '@mui/material';
import { useExpenseStore } from '../store/expenseStore';

export const ToastHost = () => {
  const toast = useExpenseStore((state) => state.toast);
  const closeToast = useExpenseStore((state) => state.closeToast);

  return (
    <Snackbar open={toast.open} autoHideDuration={2800} onClose={closeToast} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
      <Alert onClose={closeToast} severity={toast.severity} variant="filled" sx={{ width: '100%' }}>
        {toast.message}
      </Alert>
    </Snackbar>
  );
};
