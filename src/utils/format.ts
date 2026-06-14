import dayjs from 'dayjs';
import type { Language } from '../i18n';

const locales: Record<Language, string> = {
  en: 'en-IN',
  te: 'te-IN'
};

export const formatCurrency = (value: number, language: Language = 'en') =>
  new Intl.NumberFormat(locales[language], {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);

export const formatDate = (date: string, language: Language = 'en') =>
  new Intl.DateTimeFormat(locales[language], {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(dayjs(date).toDate());

export const formatShortDate = (date: string, language: Language = 'en') =>
  new Intl.DateTimeFormat(locales[language], {
    day: '2-digit',
    month: 'short'
  }).format(dayjs(date).toDate());

export const formatMonth = (date: string, language: Language = 'en') =>
  new Intl.DateTimeFormat(locales[language], {
    month: 'short',
    year: 'numeric'
  }).format(dayjs(date).toDate());

export const downloadJson = (data: unknown, filename: string) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
};
