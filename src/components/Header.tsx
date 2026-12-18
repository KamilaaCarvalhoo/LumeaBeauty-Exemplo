
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Header() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)

  const changeLanguage = (language: string) => {
    void i18n.changeLanguage(language)
    setOpen(false)
  }

  const links = [
    { label: t('nav.home'), href: '#home' },
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.team'), href: '#team' },
    { label: t('nav.gallery'), href: '#gallery' },
    { label: t('nav.contact'), href: '#contact' },
  ]

  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'pt', label: 'PT' },
    { code: 'es', label: 'ES' },
  ]

  const currentLanguage = (i18n.language || 'en').toLowerCase()

  const LanguageSelector = ({ mobile = false }: { mobile?: boolean }) => (
    <div
      className={`flex items-center gap-3 ${
        mobile ? 'mr-4' : ''
      }`}
    >
      {languages.map((language) => {
        const active = currentLanguage.startsWith(language.code)

        return (
          <button
            key={language.code}
            type="button"
            onClick={() => changeLanguage(language.code)}
            aria-label={`Change language to ${language.code}`}
            aria-pressed={active}
            className={`relative py-2 text-[9px] font-medium tracking-[0.16em] transition-all duration-300 ${
              active
                ? 'text-[#e2c17d]'
                : 'text-[#887b68] hover:text-[#f2eadc]'
            }`}
          >
            {language.label}

            {active && (
              <motion.span
                layoutId="active-language"
                className="absolute bottom-0 left-0 h-px w-full bg-[#c5a15b]"
              />
            )}
          </button>
        )
      })}
    </div>
  )

  return (
    <header className="absolute left-0 top-0 z-50 w-full border-b border-[#c5a15b]/20 bg-[#100e0c]/90 text-[#f2eadc] shadow-[0_8px_35px_rgba(0,0,0,0.18)] backdrop-blur-xl">

      {/* TOP GOLD LINE */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c5a15b]/80 to-transparent" />

      <div className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-5 sm:px-8 md:h-24 md:px-12 lg:px-20">

        {/* BRAND */}
        <a
          href="#home"
          onClick={() => setOpen(false)}
          aria-label="LÚMEA Beauty Studio - Home"
          className="group flex shrink-0 flex-col items-start"
        >
          <span className="font-serif text-[27px] tracking-[0.16em] text-[#f2eadc] transition-colors duration-300 group-hover:text-[#e2c17d] sm:text-3xl">
            LÚMEA<span className="text-[#c5a15b]">.</span>
          </span>

          <span className="-mt-1 text-[7px] tracking-[0.34em] text-[#a88b58] sm:text-[8px]">
            BEAUTY STUDIO
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 xl:gap-10 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-3 text-[9px] font-medium uppercase tracking-[0.17em] text-[#b8aa96] transition-colors duration-300 hover:text-[#e2c17d]"
            >
              {link.label}

              <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-[#8f6a32] to-[#e2c17d] transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-6 lg:flex">
          <LanguageSelector />

          <a
            href="#contact"
            className="group relative flex min-h-[44px] items-center gap-3 overflow-hidden rounded-full border border-[#c5a15b]/70 bg-gradient-to-r from-[#a77b35] via-[#dfc17f] to-[#b58a43] px-6 py-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#21170c] shadow-[0_5px_20px_rgba(197,161,91,0.12)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(197,161,91,0.25)]"
          >
            <span>{t('nav.book')}</span>

            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex items-center lg:hidden">
          <LanguageSelector mobile />

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c5a15b]/30 text-[#e2c17d] transition-all duration-300 hover:border-[#c5a15b] hover:bg-[#c5a15b]/10"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="absolute left-0 top-full w-full overflow-hidden border-t border-[#c5a15b]/20 bg-[#100e0c]/[0.98] shadow-[0_25px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:hidden"
          >
            <div className="px-7 pb-9 pt-7 sm:px-10">

              {/* MOBILE BRAND DETAIL */}
              <div className="mb-7 flex items-center gap-3">
                <Sparkles size={14} className="text-[#c5a15b]" />

                <span className="text-[8px] tracking-[0.3em] text-[#a88b58]">
                  LÚMEA BEAUTY EXPERIENCE
                </span>
              </div>

              <nav className="flex flex-col">
                {links.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                    className="flex items-center justify-between border-b border-[#c5a15b]/15 py-5 text-[11px] uppercase tracking-[0.2em] text-[#d8cbbb] transition-colors duration-300 hover:text-[#e2c17d]"
                  >
                    {link.label}

                    <ArrowUpRight
                      size={15}
                      className="text-[#a8895e]"
                    />
                  </motion.a>
                ))}
              </nav>

              {/* BOOKING BUTTON */}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-8 flex min-h-[52px] items-center justify-between rounded-full border border-[#c5a15b]/70 bg-gradient-to-r from-[#a77b35] via-[#dfc17f] to-[#b58a43] px-6 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#21170c] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(197,161,91,0.2)]"
              >
                {t('nav.book')}

                <ArrowUpRight size={16} />
              </a>

              <p className="mt-7 text-center text-[8px] tracking-[0.25em] text-[#887b68]">
                BEAUTY · ELEGANCE · INDIVIDUALITY
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
