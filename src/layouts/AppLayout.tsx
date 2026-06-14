import type { ReactNode } from 'react';
import { Box, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Stack, Toolbar, Typography, useMediaQuery, useTheme } from '@mui/material';
import AddCardIcon from '@mui/icons-material/AddCard';
import AssessmentIcon from '@mui/icons-material/Assessment';
import CategoryIcon from '@mui/icons-material/Category';
import MenuIcon from '@mui/icons-material/Menu';
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import type { TFunction } from '../i18n';

type Props = {
  children: ReactNode;
  activeSection: string;
  onSectionChange: (section: string) => void;
  mobileOpen: boolean;
  onToggleMobile: () => void;
  mode: 'light' | 'dark';
  onToggleTheme: () => void;
  t: TFunction;
};

const drawerWidth = 264;
const sections = [
  { id: 'dashboard', labelKey: 'dashboard', icon: <AssessmentIcon /> },
  { id: 'expenses', labelKey: 'expenses', icon: <AddCardIcon /> },
  { id: 'categories', labelKey: 'categories', icon: <CategoryIcon /> },
  { id: 'backup', labelKey: 'backup', icon: <SettingsBackupRestoreIcon /> }
] as const;

export const AppLayout = ({ children, activeSection, onSectionChange, mobileOpen, onToggleMobile, mode, onToggleTheme, t }: Props) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar sx={{ minHeight: 76 }}>
        <Stack>
          <Typography variant="h6">{t('appName')}</Typography>
          <Typography variant="caption" color="text.secondary">
            {t('appTagline')}
          </Typography>
        </Stack>
      </Toolbar>
      <Divider />
      <List sx={{ px: 1, py: 2 }}>
        {sections.map((section) => (
          <ListItemButton
            key={section.id}
            selected={activeSection === section.id}
            onClick={() => {
              onSectionChange(section.id);
              if (isMobile) onToggleMobile();
            }}
            sx={{ borderRadius: 2, mb: 0.5 }}
          >
            <ListItemIcon>{section.icon}</ListItemIcon>
            <ListItemText primary={t(section.labelKey)} />
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Box sx={{ p: 2 }}>
        <ListItemButton onClick={onToggleTheme} sx={{ borderRadius: 2 }}>
          <ListItemIcon>{mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}</ListItemIcon>
          <ListItemText primary={mode === 'dark' ? t('lightMode') : t('darkMode')} />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={isMobile ? mobileOpen : true}
        onClose={onToggleMobile}
        ModalProps={{ keepMounted: true }}
        sx={{
          width: { lg: drawerWidth },
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' }
        }}
      >
        {drawer}
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
        <Toolbar sx={{ display: { lg: 'none' }, justifyContent: 'space-between' }}>
          <IconButton aria-label={t('openNavigation')} onClick={onToggleMobile}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6">{t('appName')}</Typography>
          <IconButton aria-label={t('toggleTheme')} onClick={onToggleTheme}>
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Toolbar>
        <Box sx={{ p: { xs: 2, sm: 3, xl: 4 }, maxWidth: 1680, mx: 'auto' }}>{children}</Box>
      </Box>
    </Box>
  );
};
