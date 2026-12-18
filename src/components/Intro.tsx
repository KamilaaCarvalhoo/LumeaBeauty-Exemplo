
import { motion } from 'framer-motion'
import { ArrowUpRight, Globe, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface IntroProps {
  onEnter: () => void
}

const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'pt', label: 'PT', name: 'Português' },
  { code: 'es', label: 'ES', name: 'Español' },
]

const translations = {
  en: {
    top: 'EXCLUSIVE BEAUTY EXPERIENCE',
    eyebrow: 'THE ART OF BEAUTY',
    title: 'Beauty beyond',
    accent: 'expectations.',
    description:
      'Discover a world where sophistication meets individuality. Every detail is designed to celebrate your beauty.',
    button: 'DISCOVER THE EXPERIENCE',
    note: 'YOUR BEAUTY. YOUR MOMENT.',
    footer: 'LÚMEA BEAUTY STUDIO · BEAUTY WITH PURPOSE',
  },
  pt: {
    top: 'EXPERIÊNCIA DE BELEZA EXCLUSIVA',
    eyebrow: 'A ARTE DA BELEZA',
    title: 'Beleza é uma',
    accent: 'forma de arte.',
    description:
      'Descubra um universo onde a sofisticação encontra a individualidade. Cada detalhe celebra a sua beleza.',
    button: 'DESCUBRA A EXPERIÊNCIA',
    note: 'SUA BELEZA. SEU MOMENTO.',
    footer: 'LÚMEA BEAUTY STUDIO · BELEZA COM PROPÓSITO',
  },
  es: {
    top: 'EXPERIENCIA DE BELLEZA EXCLUSIVA',
    eyebrow: 'EL ARTE DE LA BELLEZA',
    title: 'Belleza sin',
    accent: 'límites.',
    description:
      'Descubre un universo donde la sofisticación se encuentra con la individualidad. Cada detalle celebra tu belleza.',
    button: 'DESCUBRE LA EXPERIENCIA',
    note: 'TU BELLEZA. TU MOMENTO.',
    footer: 'LÚMEA BEAUTY STUDIO · BELLEZA CON PROPÓSITO',
  },
}

export default function Intro({ onEnter }: IntroProps) {
  const { i18n } = useTranslation()

  const currentLanguage = (i18n.language || 'pt')
    .toLowerCase()
    .split('-')[0]

  const activeLanguage =
    currentLanguage in translations
      ? (currentLanguage as keyof typeof translations)
      : 'pt'

  const content = translations[activeLanguage]

  const changeLanguage = (language: string) => {
    void i18n.changeLanguage(language)
  }

  // Caminho compatível com localhost e GitHub Pages
  const logoPath = `${import.meta.env.BASE_URL}lumea-logo.png`

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        width: '100%',
        height: '100dvh',
        overflow: 'hidden',
        backgroundColor: '#100e0c',
        overscrollBehavior: 'none',
      }}
      className="flex flex-col px-5 py-5 sm:px-9 sm:py-7 lg:px-16 lg:py-9"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-48 -top-48 h-[550px] w-[550px] rounded-full bg-[#a47732]/15 blur-[130px]" />

        <div className="absolute -bottom-56 -right-40 h-[650px] w-[650px] rounded-full bg-[#d3a64f]/10 blur-[140px]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.65)_100%)]" />

        <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#d9bd82_0.6px,transparent_0.6px)] [background-size:20px_20px]" />

        <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#b58b47]/50 to-transparent" />

        <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-[#b58b47]/40 to-transparent" />
      </div>

      {/* HEADER */}
      <header className="relative z-20 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden items-center gap-3 sm:flex"
        >
          <span className="h-px w-9 bg-[#c5a15b]" />

          <span className="text-[9px] tracking-[0.32em] text-[#c4a56b]">
            {content.top}
          </span>
        </motion.div>

        {/* LANGUAGE SELECTOR */}
        <div className="ml-auto flex items-center gap-3 rounded-full border border-[#b58b47]/40 bg-white/[0.04] px-4 py-3 backdrop-blur-xl">
          <Globe size={14} className="text-[#c5a15b]" />

          {languages.map((language) => (
            <button
              key={language.code}
              type="button"
              onClick={() => changeLanguage(language.code)}
              aria-label={`Change language to ${language.name}`}
              aria-pressed={activeLanguage === language.code}
              className={`text-[9px] tracking-[0.15em] transition-all duration-300 ${
                activeLanguage === language.code
                  ? 'font-bold text-[#f2d69b]'
                  : 'text-[#907b5b] hover:text-white'
              }`}
            >
              {language.label}
            </button>
          ))}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="relative z-10 mx-auto grid min-h-0 w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-2 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

        {/* LOGO AREA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 25 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="order-1 flex min-h-0 items-center justify-center lg:order-2"
        >
          <div className="relative flex w-full items-center justify-center">

            {/* GOLD LIGHT */}
            <div className="absolute h-[75%] w-[75%] rounded-full bg-[#c99b43]/20 blur-[85px]" />

            {/* GOLD FRAME */}
            <div className="relative rounded-[48%_48%_20px_20px] bg-gradient-to-br from-[#f4dfaa] via-[#a77a32] to-[#5e421d] p-[1px] shadow-[0_30px_100px_rgba(193,146,61,0.18)]">
              <div className="rounded-[48%_48%_19px_19px] border border-[#f5dfaa]/20 bg-gradient-to-b from-[#292019] via-[#17120f] to-[#0d0b09] p-3 sm:p-5">

                <div className="overflow-hidden rounded-[48%_48%_14px_14px] border border-[#b58b47]/20 bg-[#17110b] p-3 sm:p-4">
                  <img
                    src={logoPath}
                    alt="LÚMEA Beauty Studio"
                    draggable={false}
                    className="block h-auto max-h-[27dvh] w-auto max-w-[min(58vw,220px)] object-contain drop-shadow-[0_10px_25px_rgba(224,176,78,0.2)] sm:max-h-[35dvh] sm:max-w-[280px] lg:max-h-[65dvh] lg:max-w-[450px]"
                    onError={(event) => {
                      console.error(
                        'Não foi possível carregar o logotipo:',
                        logoPath,
                      )
                      event.currentTarget.style.visibility = 'hidden'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* DECORATIVE ELEMENTS */}
            <Sparkles
              size={25}
              strokeWidth={1}
              className="absolute -right-3 top-[17%] text-[#d8b46c] sm:-right-7 sm:size-8"
            />

            <div className="absolute -bottom-5 -left-4 h-12 w-12 rounded-full border border-[#c5a15b]/40 sm:-bottom-8 sm:-left-8 sm:h-16 sm:w-16" />

            <div className="absolute -right-5 bottom-[15%] hidden h-px w-20 bg-gradient-to-r from-transparent to-[#c5a15b]/60 lg:block" />
          </div>
        </motion.div>

        {/* EDITORIAL TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left"
        >
          <div className="mb-3 flex items-center gap-3 sm:mb-7">
            <span className="h-px w-10 bg-[#c5a15b]" />

            <span className="text-[8px] tracking-[0.32em] text-[#c5a15b] sm:text-[10px]">
              {content.eyebrow}
            </span>

            <Sparkles size={12} className="text-[#c5a15b]" />
          </div>

          <h1 className="font-serif text-[clamp(2.5rem,5.8vw,6.2rem)] font-normal leading-[1.03] tracking-[-0.045em] text-[#f2eadc]">
            {content.title}
            <br />
            <span className="italic text-[#d3ad69]">
              {content.accent}
            </span>
          </h1>

          <div className="my-4 h-px w-16 bg-gradient-to-r from-transparent via-[#c5a15b] to-transparent sm:my-7 lg:mx-0" />

          <p className="max-w-[430px] text-[11px] font-light leading-6 text-[#b8aa96] sm:text-sm sm:leading-8">
            {content.description}
          </p>

          {/* BUTTON */}
          <motion.button
            type="button"
            onClick={onEnter}
            whileHover={{ scale: 1.045 }}
            whileTap={{ scale: 0.97 }}
            className="group relative mt-5 inline-flex min-h-[50px] items-center justify-center gap-5 overflow-hidden rounded-full border border-[#d2b06e] bg-gradient-to-r from-[#b58a43] via-[#dfc17f] to-[#a77b35] px-7 py-4 text-[8px] font-medium tracking-[0.2em] text-[#21170c] shadow-[0_12px_35px_rgba(190,145,65,0.2)] transition-all duration-500 hover:shadow-[0_15px_45px_rgba(211,172,94,0.35)] sm:mt-9 sm:min-h-[58px] sm:px-10 sm:text-[9px]"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

            <span className="relative">
              {content.button}
            </span>

            <ArrowUpRight
              size={16}
              className="relative transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </motion.button>

          {/* SMALL NOTE */}
          <div className="mt-5 flex items-center gap-3 sm:mt-8">
            <span className="h-px w-7 bg-[#c5a15b]" />

            <span className="text-[7px] tracking-[0.27em] text-[#c0a574] sm:text-[8px]">
              {content.note}
            </span>
          </div>
        </motion.div>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 flex items-center justify-center">
        <div className="flex items-center gap-3">
          <span className="h-px w-6 bg-[#c5a15b]/60" />

          <span className="text-center text-[7px] tracking-[0.25em] text-[#b29a70]/80 sm:text-[8px]">
            {content.footer}
          </span>

          <span className="h-px w-6 bg-[#c5a15b]/60" />
        </div>
      </footer>
    </motion.section>
  )
}
