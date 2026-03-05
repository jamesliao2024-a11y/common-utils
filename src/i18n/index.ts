import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import zhCN from '@/locales/zh-CN.json';
import en from '@/locales/en.json';

/**
 * i18n 初始化配置
 * i18n initialization config
 *
 * 支持语言：zh-CN（默认）、en
 * Supported languages: zh-CN (default), en
 */
i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            'zh-CN': { translation: zhCN },
            en: { translation: en },
        },
        fallbackLng: 'zh-CN',
        interpolation: {
            escapeValue: false, // React 已自动防 XSS / React auto-escapes
        },
        detection: {
            order: ['localStorage', 'navigator'],
            lookupLocalStorage: 'devtoolkit:lang',
            caches: ['localStorage'],
        },
    });

export default i18n;
