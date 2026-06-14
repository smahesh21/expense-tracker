import type { ReactNode } from 'react';
import { Box, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Stack, Toolbar, Typography, useMediaQuery, useTheme } from '@mui/material';
import AddCardIcon from '@mui/icons-material/AddCard';
import AssessmentIcon from '@mui/icons-material/Assessment';
import CategoryIcon from '@mui/icons-material/Category';
import MenuIcon from '@mui/icons-material/Menu';
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

type Props = {
  children: ReactNode;
  activeSection: string;
  onSectionChange: (section: string) => void;
  mobileOpen: boolean;
  onToggleMobile: () => void;
  mode: 'light' | 'dark';
  onToggleTheme: () => void;
};

const drawerWidth = 264;
const sections = [
  { id: 'dashboard', label: 'Dashboard', icon: <AssessmentIcon /> },
  { id: 'expenses', label: 'Expenses', icon: <AddCardIcon /> },
  { id: 'categories', label: 'Categories', icon: <CategoryIcon /> },
  { id: 'backup', label: 'Backup', icon: <SettingsBackupRestoreIcon /> }
];

export const AppLayout = ({ children, activeSection, onSectionChange, mobileOpen, onToggleMobile, mode, onToggleTheme }: Props) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar sx={{ minHeight: 76 }}>
        <Stack>
          <Typography variant="h6">Expense Tracker</Typography>
          <Typography variant="caption" color="text.secondary">
            Construction ready, generic by design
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
            <ListItemText primary={section.label} />
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Box sx={{ p: 2 }}>
        <ListItemButton onClick={onToggleTheme} sx={{ borderRadius: 2 }}>
          <ListItemIcon>{mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}</ListItemIcon>
          <ListItemText primary={mode === 'dark' ? 'Light mode' : 'Dark mode'} />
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
          <IconButton aria-label="Open navigation" onClick={onToggleMobile}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6">Expense Tracker</Typography>
          <IconButton aria-label="Toggle theme" onClick={onToggleTheme}>
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Toolbar>
        <Box sx={{ p: { xs: 2, sm: 3, xl: 4 }, maxWidth: 1680, mx: 'auto' }}>{children}</Box>
      </Box>
    </Box>
  );
};
