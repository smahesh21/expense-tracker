import { useEffect, useMemo, useState } from 'react';
import { CssBaseline, LinearProgress, ThemeProvider } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { AppLayout } from './layouts/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { ExpensesPage } from './pages/ExpensesPage';
import { SettingsPage } from './pages/SettingsPage';
import { ToastHost } from './components/ToastHost';
import { useExpenseStore } from './store/expenseStore';
import { buildTheme } from './theme';

export const App = () => {
  const [mode, setMode] = useState<'light' | 'dark'>(
    (localStorage.getItem('expense-theme') as 'light' | 'dark' | null) ?? 'light'
  );
  const [activeSection, setActiveSection] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useMemo(() => buildTheme(mode), [mode]);

  const expenses = useExpenseStore((state) => state.expenses);
  const categories = useExpenseStore((state) => state.categories);
  const loading = useExpenseStore((state) => state.loading);
  const initialize = useExpenseStore((state) => state.initialize);
  const addExpense = useExpenseStore((state) => state.addExpense);
  const updateExpense = useExpenseStore((state) => state.updateExpense);
  const deleteExpense = useExpenseStore((state) => state.deleteExpense);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  const toggleTheme = () => {
    setMode((current) => {
      const next = current === 'light' ? 'dark' : 'light';
      localStorage.setItem('expense-theme', next);
      return next;
    });
  };

  const content = () => {
    if (activeSection === 'expenses') {
      return <ExpensesPage expenses={expenses} categories={categories} onAdd={addExpense} onUpdate={updateExpense} onDelete={deleteExpense} />;
    }
    if (activeSection === 'categories') return <SettingsPage section="categories" />;
    if (activeSection === 'backup') return <SettingsPage section="backup" />;
    return <DashboardPage expenses={expenses} categories={categories} />;
  };

  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <CssBaseline />
        {loading && <LinearProgress />}
        <AppLayout
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          mobileOpen={mobileOpen}
          onToggleMobile={() => setMobileOpen((open) => !open)}
          mode={mode}
          onToggleTheme={toggleTheme}
        >
          {content()}
        </AppLayout>
        <ToastHost />
      </LocalizationProvider>
    </ThemeProvider>
  );
};
