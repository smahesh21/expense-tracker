import { Alert, Snackbar } from '@mui/material';
import type { TFunction } from '../i18n';
import { useExpenseStore } from '../store/expenseStore';

type Props = {
  t: TFunction;
};

export const ToastHost = ({ t }: Props) => {
  const toast = useExpenseStore((state) => state.toast);
  const closeToast = useExpenseStore((state) => state.closeToast);

  return (
    <Snackbar open={toast.open} autoHideDuration={2800} onClose={closeToast} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
      <Alert onClose={closeToast} severity={toast.severity} variant="filled" sx={{ width: '100%' }}>
        {t(toast.messageKey)}
      </Alert>
    </Snackbar>
  );
};
