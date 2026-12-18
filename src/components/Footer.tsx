
import { useTranslation } from 'react-i18next'
import {
  ArrowUpRight,
  Camera,
  MessageCircle,
  ArrowUp,
} from 'lucide-react'

const WHATSAPP_NUMBER = '5511999999999'

export default function Footer() {
  const { t } = useTranslation()

  const currentYear = new Date().getFullYear()

  const logoPath = `${import.meta.env.BASE_URL}lumea-logo.png`

  const links = [
    { label: t('footer.home', 'Home'), href: '#home' },
    { label: t('footer.services', 'Services'), href: '#services' },
    { label: t('footer.about', 'About'), href: '#about' },
    { label: t('footer.team', 'Our Team'), href: '#team' },
    { label: t('footer.gallery', 'Gallery'), href: '#gallery' },
    { label: t('footer.contact', 'Contact'), href: '#contact' },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-[#8f6a32]/30 bg-[#100e0c] px-6 pt-16 text-[#f2eadc] md:px-12 lg:px-20">

      {/* Decorative glow */}
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#c5a15b]/[0.05] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Main footer */}
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-20">

          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex flex-col">
              <img
                src={logoPath}
                alt="LÚMEA Beauty Studio"
                loading="lazy"
                className="mb-4 h-14 w-auto object-contain object-left"
              />

              <span className="text-[9px] uppercase tracking-[0.35em] text-[#c5a15b]">
                Beauty Studio
              </span>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#b8aa96]">
              {t(
                'footer.description',
                'A beauty experience created to celebrate your individuality, elegance and confidence.'
              )}
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8f6a32]/50 text-[#c5a15b] transition-all duration-300 hover:border-[#c5a15b] hover:bg-[#c5a15b] hover:text-[#100e0c]"
              >
                <Camera size={17} />
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8f6a32]/50 text-[#c5a15b] transition-all duration-300 hover:border-[#c5a15b] hover:bg-[#c5a15b] hover:text-[#100e0c]"
              >
                <MessageCircle size={17} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c5a15b]">
              {t('footer.navigation', 'Navigation')}
            </h3>

            <ul className="space-y-4">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#b8aa96] transition-colors duration-300 hover:text-[#e2c17d]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c5a15b]">
              {t('footer.contactTitle', 'Get in touch')}
            </h3>

            <p className="mb-6 max-w-xs text-sm leading-7 text-[#b8aa96]">
              {t(
                'footer.contactDescription',
                'We would love to help you discover your next beauty experience.'
              )}
            </p>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 border-b border-[#8f6a32] pb-2 text-xs uppercase tracking-[0.15em] text-[#e2c17d] transition-colors hover:text-[#f2eadc]"
            >
              {t('footer.bookAppointment', 'Book an appointment')}
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-[#51432f]/50 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-[10px] tracking-wide text-[#897b68]">
            © {currentYear} LÚMEA Beauty Studio.{' '}
            {t('footer.rights', 'All rights reserved.')}
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#8f6a32]/50 text-[#c5a15b] transition-all duration-300 hover:bg-[#c5a15b] hover:text-[#100e0c]"
          >
            <ArrowUp
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </a>

          <p className="text-[9px] uppercase tracking-[0.2em] text-[#897b68]">
            Crafted with elegance
          </p>
        </div>
      </div>
    </footer>
  )
}
