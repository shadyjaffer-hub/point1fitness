import { useTranslation } from 'react-i18next';
import { DEFAULT_LANGUAGE, isLanguage, type Language } from '../i18n/languages';
import styles from './LanguageSwitch.module.css';

/** Toggles Arabic ↔ English. i18n/index.ts updates <html lang/dir> on change. */
export function LanguageSwitch() {
  const { t, i18n } = useTranslation();
  const current: Language = isLanguage(i18n.language) ? i18n.language : DEFAULT_LANGUAGE;
  const target: Language = current === 'ar' ? 'en' : 'ar';

  return (
    <button
      type="button"
      className={styles.switch}
      lang={target}
      onClick={() => void i18n.changeLanguage(target)}
    >
      {t('languageSwitch.label')}
    </button>
  );
}
