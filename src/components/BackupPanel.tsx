import { ChangeEvent, useRef } from 'react';
import { Button, Stack, Typography } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import type { TFunction } from '../i18n';
import { useExpenseStore } from '../store/expenseStore';
import { downloadJson } from '../utils/format';

type Props = {
  t: TFunction;
};

export const BackupPanel = ({ t }: Props) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const expenses = useExpenseStore((state) => state.expenses);
  const categories = useExpenseStore((state) => state.categories);
  const importState = useExpenseStore((state) => state.importState);

  const exportBackup = () => {
    downloadJson({ expenses, categories, exportedAt: new Date().toISOString() }, `expense-backup-${new Date().toISOString().slice(0, 10)}.json`);
  };

  const importBackup = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = JSON.parse(text) as { expenses: typeof expenses; categories: typeof categories };
    if (Array.isArray(parsed.expenses) && Array.isArray(parsed.categories)) {
      importState(parsed);
    }
    event.target.value = '';
  };

  return (
    <Stack spacing={2}>
      <Typography variant="h6">{t('backup')}</Typography>
      <Typography variant="body2" color="text.secondary">
        {t('backupDescription')}
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <Button variant="contained" startIcon={<DownloadIcon />} onClick={exportBackup}>
          {t('downloadBackup')}
        </Button>
        <Button variant="outlined" startIcon={<FileUploadIcon />} onClick={() => inputRef.current?.click()}>
          {t('importJson')}
        </Button>
      </Stack>
      <input ref={inputRef} type="file" accept="application/json" hidden onChange={importBackup} />
    </Stack>
  );
};
