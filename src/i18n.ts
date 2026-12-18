
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import pt from './locales/pt.json'
import en from './locales/en.json'
import es from './locales/es.json'

i18n.use(initReactI18next).init({
  resources: {
    pt: {
      translation: pt,
    },
    en: {
      translation: en,
    },
    es: {
      translation: es,
    },
  },

  // Idioma padrão do site
  lng: 'pt',

  // Idioma utilizado quando uma tradução não existir
  fallbackLng: 'pt',

  // Idiomas disponíveis
  supportedLngs: ['pt', 'en', 'es'],

  // Evita conversões automáticas de códigos de idioma
  load: 'languageOnly',

  interpolation: {
    escapeValue: false,
  },

  // Não utiliza detecção automática do navegador
  // O site sempre começa em português
})

export default i18n
