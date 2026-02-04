import { useI18n } from 'vue-i18n';

export function enumLabel(path: string, value?: string): string {
  const i18n = useI18n();

  if (!value) return '';

  const normalized = value.toLowerCase();
  const key = `${path}.${normalized}`;

  if (i18n.te(key)) {
    return i18n.t(key);
  }

  return normalized.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}
