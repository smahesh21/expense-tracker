export type Language = 'en' | 'te';

export const languages: { code: Language; label: string; nativeLabel: string; locale: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', locale: 'en-IN' },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు', locale: 'te-IN' }
];

export const defaultLanguage: Language = 'en';

export const getStoredLanguage = (): Language => {
  const stored = localStorage.getItem('expense-language');
  return stored === 'te' || stored === 'en' ? stored : defaultLanguage;
};

export const translationKeys = {
  appName: 'Expense Tracker',
  appTagline: 'Construction ready, generic by design',
  dashboard: 'Dashboard',
  expenses: 'Expenses',
  categories: 'Categories',
  backup: 'Backup',
  lightMode: 'Light mode',
  darkMode: 'Dark mode',
  openNavigation: 'Open navigation',
  toggleTheme: 'Toggle theme',
  dashboardSubtitle: 'Track every rupee across construction, personal, business, travel, or any project.',
  totalExpenditure: 'Total Expenditure',
  recordedExpenses: '{{count}} recorded expenses',
  thisMonth: 'This Month',
  currentMonthOutflow: 'Current month outflow',
  last7Days: 'Last 7 Days',
  weeklyExpenditure: 'Weekly expenditure',
  highestExpense: 'Highest Expense',
  noExpensesYet: 'No expenses yet',
  recentActivity: 'Recent Activity',
  categorySpending: 'Category Spending',
  monthlyExpenses: 'Monthly Expenses',
  expenseTrend: 'Expense Trend',
  expensesSubtitle: 'Add, filter, sort, edit, and delete project or personal expenses.',
  addExpense: 'Add Expense',
  editExpense: 'Edit Expense',
  saveChanges: 'Save Changes',
  deleteExpenseQuestion: 'Delete expense?',
  deleteExpenseMessage: 'This will permanently remove {{name}}. Export a backup first if you need to preserve it.',
  cancel: 'Cancel',
  delete: 'Delete',
  edit: 'Edit',
  date: 'Date',
  itemName: 'Item name',
  category: 'Category',
  cost: 'Cost',
  notes: 'Notes',
  noNotes: 'No notes',
  actions: 'Actions',
  searchItem: 'Search item',
  allCategories: 'All categories',
  from: 'From',
  to: 'To',
  newest: 'Newest',
  high: 'High',
  low: 'Low',
  reset: 'Reset',
  noExpensesFound: 'No expenses found',
  noExpensesFoundMessage: 'Try changing filters or add a new expense to get started.',
  dateRequired: 'Date is required',
  costRequired: 'Cost is required',
  costPositive: 'Cost must be a positive number',
  itemNameRequired: 'Item name is required',
  categoryRequired: 'Category is required',
  settingsSubtitle: 'Keep the tracker organized and portable.',
  language: 'Language',
  languageDescription: 'Choose the app language.',
  manageCategoriesDescription: 'Manage reusable spending buckets.',
  add: 'Add',
  addCategory: 'Add Category',
  name: 'Name',
  monthlyBudget: 'Monthly budget',
  color: 'Color',
  save: 'Save',
  categoryHasExpenses: 'Category has expenses',
  backupDescription: 'Export a portable JSON backup or restore one from another browser.',
  downloadBackup: 'Download Backup',
  importJson: 'Import JSON',
  expenseAdded: 'Expense added',
  expenseUpdated: 'Expense updated',
  expenseDeleted: 'Expense deleted',
  categoryCreated: 'Category created',
  categoryDeleted: 'Category deleted',
  backupImported: 'Backup imported',
  uncategorized: 'Uncategorized',
  materials: 'Materials',
  labor: 'Labor',
  machinery: 'Machinery',
  permits: 'Permits',
  transport: 'Transport',
  utilities: 'Utilities',
  finishing: 'Finishing'
} as const;

export type TranslationKey = keyof typeof translationKeys;
type TranslationMap = Record<TranslationKey, string>;

export const translations: Record<Language, TranslationMap> = {
  en: translationKeys,
  te: {
    appName: 'ఖర్చుల ట్రాకర్',
    appTagline: 'నిర్మాణానికి సిద్ధం, ఏ అవసరానికైనా సరిపోయేలా',
    dashboard: 'డాష్‌బోర్డ్',
    expenses: 'ఖర్చులు',
    categories: 'వర్గాలు',
    backup: 'బ్యాకప్',
    lightMode: 'లైట్ మోడ్',
    darkMode: 'డార్క్ మోడ్',
    openNavigation: 'నావిగేషన్ తెరవండి',
    toggleTheme: 'థీమ్ మార్చండి',
    dashboardSubtitle: 'నిర్మాణం, వ్యక్తిగతం, వ్యాపారం, ప్రయాణం లేదా ఏ ప్రాజెక్టుకైనా ప్రతి రూపాయిని ట్రాక్ చేయండి.',
    totalExpenditure: 'మొత్తం ఖర్చు',
    recordedExpenses: '{{count}} నమోదైన ఖర్చులు',
    thisMonth: 'ఈ నెల',
    currentMonthOutflow: 'ప్రస్తుత నెల ఖర్చు',
    last7Days: 'గత 7 రోజులు',
    weeklyExpenditure: 'వారపు ఖర్చు',
    highestExpense: 'అత్యధిక ఖర్చు',
    noExpensesYet: 'ఇంకా ఖర్చులు లేవు',
    recentActivity: 'ఇటీవలి చలనం',
    categorySpending: 'వర్గాల వారీ ఖర్చు',
    monthlyExpenses: 'నెలవారీ ఖర్చులు',
    expenseTrend: 'ఖర్చుల ధోరణి',
    expensesSubtitle: 'ప్రాజెక్ట్ లేదా వ్యక్తిగత ఖర్చులను జోడించండి, ఫిల్టర్ చేయండి, క్రమబద్ధీకరించండి, సవరించండి, తొలగించండి.',
    addExpense: 'ఖర్చు జోడించండి',
    editExpense: 'ఖర్చు సవరించండి',
    saveChanges: 'మార్పులు సేవ్ చేయండి',
    deleteExpenseQuestion: 'ఖర్చును తొలగించాలా?',
    deleteExpenseMessage: 'ఇది {{name}}ను శాశ్వతంగా తొలగిస్తుంది. దాన్ని నిల్వ ఉంచాలి అనుకుంటే ముందుగా బ్యాకప్ ఎగుమతి చేయండి.',
    cancel: 'రద్దు',
    delete: 'తొలగించు',
    edit: 'సవరించు',
    date: 'తేదీ',
    itemName: 'వస్తువు పేరు',
    category: 'వర్గం',
    cost: 'ఖర్చు',
    notes: 'గమనికలు',
    noNotes: 'గమనికలు లేవు',
    actions: 'చర్యలు',
    searchItem: 'వస్తువు వెతకండి',
    allCategories: 'అన్ని వర్గాలు',
    from: 'నుంచి',
    to: 'వరకు',
    newest: 'కొత్తవి',
    high: 'ఎక్కువ',
    low: 'తక్కువ',
    reset: 'రీసెట్',
    noExpensesFound: 'ఖర్చులు కనబడలేదు',
    noExpensesFoundMessage: 'ఫిల్టర్లను మార్చండి లేదా ప్రారంభించడానికి కొత్త ఖర్చును జోడించండి.',
    dateRequired: 'తేదీ అవసరం',
    costRequired: 'ఖర్చు అవసరం',
    costPositive: 'ఖర్చు ధన సంఖ్య అయి ఉండాలి',
    itemNameRequired: 'వస్తువు పేరు అవసరం',
    categoryRequired: 'వర్గం అవసరం',
    settingsSubtitle: 'ట్రాకర్‌ను క్రమబద్ధంగా మరియు సులభంగా తరలించదగినదిగా ఉంచండి.',
    language: 'భాష',
    languageDescription: 'యాప్ భాషను ఎంచుకోండి.',
    manageCategoriesDescription: 'మళ్లీ ఉపయోగించగల ఖర్చు వర్గాలను నిర్వహించండి.',
    add: 'జోడించు',
    addCategory: 'వర్గం జోడించండి',
    name: 'పేరు',
    monthlyBudget: 'నెలవారీ బడ్జెట్',
    color: 'రంగు',
    save: 'సేవ్',
    categoryHasExpenses: 'ఈ వర్గంలో ఖర్చులు ఉన్నాయి',
    backupDescription: 'తరలించగల JSON బ్యాకప్‌ను ఎగుమతి చేయండి లేదా మరో బ్రౌజర్ నుండి పునరుద్ధరించండి.',
    downloadBackup: 'బ్యాకప్ డౌన్‌లోడ్',
    importJson: 'JSON దిగుమతి',
    expenseAdded: 'ఖర్చు జోడించబడింది',
    expenseUpdated: 'ఖర్చు నవీకరించబడింది',
    expenseDeleted: 'ఖర్చు తొలగించబడింది',
    categoryCreated: 'వర్గం సృష్టించబడింది',
    categoryDeleted: 'వర్గం తొలగించబడింది',
    backupImported: 'బ్యాకప్ దిగుమతి చేయబడింది',
    uncategorized: 'వర్గం లేనిది',
    materials: 'సామగ్రి',
    labor: 'కూలీ',
    machinery: 'యంత్రాలు',
    permits: 'అనుమతులు',
    transport: 'రవాణా',
    utilities: 'యుటిలిటీలు',
    finishing: 'ఫినిషింగ్'
  }
};

export const translate = (language: Language, key: TranslationKey, values?: Record<string, string | number>) => {
  let text = translations[language][key];
  Object.entries(values ?? {}).forEach(([name, value]) => {
    text = text.split(`{{${name}}}`).join(String(value));
  });
  return text;
};

export type TFunction = (key: TranslationKey, values?: Record<string, string | number>) => string;

export const translateDefaultCategory = (categoryId: string, fallback: string, language: Language) => {
  const key = categoryId as TranslationKey;
  return key in translations[language] ? translate(language, key) : fallback;
};
