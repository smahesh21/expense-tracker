import { Card, CardContent, Grid, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { BackupPanel } from '../components/BackupPanel';
import { CategoryManager } from '../components/CategoryManager';
import { languages, type Language, type TFunction } from '../i18n';

type Props = {
  section: 'categories' | 'backup';
  language: Language;
  onLanguageChange: (language: Language) => void;
  t: TFunction;
};

export const SettingsPage = ({ section, language, onLanguageChange, t }: Props) => (
  <Stack spacing={3}>
    <div>
      <Typography variant="h4">{section === 'categories' ? t('categories') : t('backup')}</Typography>
      <Typography color="text.secondary">{t('settingsSubtitle')}</Typography>
    </div>
    <Grid container spacing={2}>
      <Grid item xs={12} md={5}>
        <Card>
          <CardContent>
            <Stack spacing={1.5}>
              <div>
                <Typography variant="h6">{t('language')}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {t('languageDescription')}
                </Typography>
              </div>
              <TextField
                select
                fullWidth
                label={t('language')}
                value={language}
                onChange={(event) => onLanguageChange(event.target.value as Language)}
              >
                {languages.map((item) => (
                  <MenuItem key={item.code} value={item.code}>
                    {item.nativeLabel}
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
          </CardContent>
        </Card>
      </Grid>
      {section === 'categories' && (
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <CategoryManager language={language} t={t} />
            </CardContent>
          </Card>
        </Grid>
      )}
      {section === 'backup' && (
        <Grid item xs={12} md={7}>
          <Card>
            <CardContent>
              <BackupPanel t={t} />
            </CardContent>
          </Card>
        </Grid>
      )}
    </Grid>
  </Stack>
);
