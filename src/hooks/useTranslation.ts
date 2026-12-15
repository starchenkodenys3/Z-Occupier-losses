import { useAppSelector } from '../redux/hooks';
import { translations } from '../locales/translations';

export function useTranslation() { 
    const language = useAppSelector((state) => state.settings.language);
    const t = translations[language];

    return {t, language}
}