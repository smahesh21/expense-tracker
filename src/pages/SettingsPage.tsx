import { Card, CardContent, Grid, Stack, Typography } from '@mui/material';
import { BackupPanel } from '../components/BackupPanel';
import { CategoryManager } from '../components/CategoryManager';

type Props = {
  section: 'categories' | 'backup';
};

export const SettingsPage = ({ section }: Props) => (
  <Stack spacing={3}>
    <div>
      <Typography variant="h4">{section === 'categories' ? 'Categories' : 'Backup'}</Typography>
      <Typography color="text.secondary">Keep the tracker organized and portable.</Typography>
    </div>
    <Grid container spacing={2}>
      {section === 'categories' && (
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <CategoryManager />
            </CardContent>
          </Card>
        </Grid>
      )}
      {section === 'backup' && (
        <Grid item xs={12} md={7}>
          <Card>
            <CardContent>
              <BackupPanel />
            </CardContent>
          </Card>
        </Grid>
      )}
    </Grid>
  </Stack>
);
