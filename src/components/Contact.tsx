
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import {
  ArrowUpRight,
  MessageCircle,
  Sparkles,
  MapPin,
  Navigation,
} from 'lucide-react'

const WHATSAPP_NUMBER = '5511999999999'

// Localização demonstrativa do LÚMEA
const STUDIO_LOCATION = 'Praça do Comércio, Lisboa, Portugal'

const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=Pra%C3%A7a%20do%20Com%C3%A9rcio%2C%20Lisbon%2C%20Portugal&t=&z=15&ie=UTF8&iwloc=&output=embed'

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Pra%C3%A7a+do+Com%C3%A9rcio%2C+Lisbon%2C+Portugal'

export default function Contact() {
  const { t } = useTranslation()

  const [name, setName] = useState('')
  const [service, setService] = useState('')
  const [details, setDetails] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const message = [
      t('contact.message.greeting'),
      '',
      `${t('contact.message.name')}: ${name}`,
      `${t('contact.message.service')}: ${service}`,
      `${t('contact.message.details')}: ${details}`,
      `${t('contact.message.date')}: ${date || t('contact.message.notSpecified')}`,
      `${t('contact.message.time')}: ${time || t('contact.message.notSpecified')}`,
    ].join('\n')

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  const inputClass =
    'w-full rounded-sm border border-[#51432f] bg-[#17130f] px-4 py-3.5 text-sm text-[#f2eadc] placeholder:text-[#897b68] outline-none transition-all duration-300 hover:border-[#8f6a32] focus:border-[#c5a15b] focus:ring-1 focus:ring-[#c5a15b]/20'

  const labelClass =
    'mb-2.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#c5a15b]'

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#100e0c] px-6 py-24 text-[#f2eadc] md:px-12 md:py-32 lg:px-20"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#c5a15b]/[0.04] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#c5a15b]/[0.05] blur-[120px]" />

      {/* Main contact content */}
      <div className="relative mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

        {/* Left content */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#c5a15b]" />

              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c5a15b]">
                {t('contact.eyebrow')}
              </p>
            </div>

            <h2 className="max-w-lg font-[var(--font-heading)] text-5xl font-light leading-[1.1] tracking-wide text-[#f2eadc] md:text-6xl lg:text-7xl">
              {t('contact.title')}
            </h2>

            <div className="mt-7 h-px w-20 bg-gradient-to-r from-[#c5a15b] to-transparent" />

            <p className="mt-8 max-w-md text-sm leading-8 text-[#b8aa96]">
              {t('contact.description')}
            </p>
          </div>

          {/* Contact highlight */}
          <div className="mt-14 border-l border-[#8f6a32] py-2 pl-6 lg:mt-20">
            <div className="mb-3 flex items-center gap-2 text-[#c5a15b]">
              <Sparkles size={15} strokeWidth={1.4} />

              <span className="text-[10px] uppercase tracking-[0.22em]">
                LÚMEA Beauty Studio
              </span>
            </div>

            <p className="max-w-xs font-[var(--font-heading)] text-2xl font-light italic leading-relaxed text-[#e2c17d]">
              {t('contact.highlight')}
            </p>
          </div>
        </div>

        {/* Contact form */}
        <div className="relative">
          <div className="absolute -inset-px rounded-sm bg-gradient-to-br from-[#c5a15b]/30 via-transparent to-[#8f6a32]/20" />

          <div className="relative border border-[#51432f]/70 bg-[#17130f] p-6 shadow-2xl shadow-black/30 md:p-9 lg:p-10">

            <div className="mb-8 flex items-center justify-between border-b border-[#51432f]/60 pb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#c5a15b]">
                  LÚMEA
                </p>

                <h3 className="mt-2 font-[var(--font-heading)] text-2xl font-light text-[#f2eadc]">
                  {t('contact.submit')}
                </h3>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8f6a32]/50 text-[#c5a15b]">
                <MessageCircle size={19} strokeWidth={1.3} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <div>
                <label htmlFor="name" className={labelClass}>
                  {t('contact.nameLabel')}
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  autoComplete="name"
                  className={inputClass}
                  placeholder={t('contact.namePlaceholder')}
                />
              </div>

              {/* Service */}
              <div>
                <label htmlFor="service" className={labelClass}>
                  {t('contact.serviceLabel')}
                </label>

                <select
                  id="service"
                  name="service"
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                  required
                  className={`${inputClass} appearance-none cursor-pointer`}
                >
                  <option value="" className="bg-[#17130f]">
                    {t('contact.servicePlaceholder')}
                  </option>

                  <option value={t('contact.services.cut')} className="bg-[#17130f]">
                    {t('contact.services.cut')}
                  </option>

                  <option value={t('contact.services.color')} className="bg-[#17130f]">
                    {t('contact.services.color')}
                  </option>

                  <option value={t('contact.services.treatment')} className="bg-[#17130f]">
                    {t('contact.services.treatment')}
                  </option>

                  <option value={t('contact.services.styling')} className="bg-[#17130f]">
                    {t('contact.services.styling')}
                  </option>

                  <option value={t('contact.services.other')} className="bg-[#17130f]">
                    {t('contact.services.other')}
                  </option>
                </select>
              </div>

              {/* Details */}
              <div>
                <label htmlFor="details" className={labelClass}>
                  {t('contact.detailsLabel')}
                </label>

                <textarea
                  id="details"
                  name="details"
                  value={details}
                  onChange={(event) => setDetails(event.target.value)}
                  required
                  rows={4}
                  className={`${inputClass} resize-y`}
                  placeholder={t('contact.detailsPlaceholder')}
                />
              </div>

              {/* Date and time */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="date" className={labelClass}>
                    {t('contact.dateLabel')}
                  </label>

                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className={`${inputClass} [color-scheme:dark]`}
                  />
                </div>

                <div>
                  <label htmlFor="time" className={labelClass}>
                    {t('contact.timeLabel')}
                  </label>

                  <input
                    id="time"
                    name="time"
                    type="time"
                    value={time}
                    onChange={(event) => setTime(event.target.value)}
                    className={`${inputClass} [color-scheme:dark]`}
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-between border border-[#c5a15b] bg-gradient-to-r from-[#c5a15b] to-[#a98243] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#100e0c] transition-all duration-300 hover:from-[#e2c17d] hover:to-[#c5a15b] hover:shadow-[0_0_30px_rgba(197,161,91,0.18)]"
              >
                <span>{t('contact.submit')}</span>

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </button>

              <p className="text-center text-[10px] leading-6 text-[#897b68]">
                {t('contact.note')}
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Location Section */}
      <div className="relative mx-auto mt-24 max-w-6xl">

        {/* Location heading */}
        <div className="mb-10 flex flex-col justify-between gap-7 md:flex-row md:items-end">

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#c5a15b]" />

              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c5a15b]">
                {t('contact.location.eyebrow')}
              </p>
            </div>

            <h3 className="font-[var(--font-heading)] text-4xl font-light leading-tight text-[#f2eadc] md:text-5xl lg:text-6xl">
              {t('contact.location.title')}
            </h3>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#b8aa96]">
              {t('contact.location.description')}
            </p>
          </div>

          {/* Address */}
          <div className="flex items-start gap-4 border-l border-[#8f6a32] py-2 pl-5 md:min-w-[220px]">
            <MapPin
              size={19}
              strokeWidth={1.3}
              className="mt-1 text-[#c5a15b]"
            />

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#c5a15b]">
                {t('contact.location.findUs')}
              </p>

              <p className="mt-2 text-sm text-[#f2eadc]">
                {t('contact.location.city')}
              </p>

              <p className="mt-1 text-xs leading-6 text-[#897b68]">
                {t('contact.location.address')}
              </p>
            </div>
          </div>
        </div>

        {/* Google Maps */}
        <div className="group relative border border-[#8f6a32]/50 bg-[#17130f] p-2 shadow-2xl shadow-black/30">

          <div className="pointer-events-none absolute inset-2 z-10 border border-white/[0.04]" />

          <iframe
            title={t('contact.location.mapTitle')}
            src={MAP_EMBED_URL}
            width="100%"
            height="400"
            style={{
              border: 0,
              filter: 'grayscale(0.85) contrast(0.95) brightness(0.85)',
            }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block w-full"
          />
        </div>

        {/* Map footer */}
        <div className="mt-7 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">

          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#c5a15b] shadow-[0_0_10px_rgba(197,161,91,0.6)]" />

            <p className="text-[10px] uppercase tracking-[0.16em] text-[#897b68]">
              {t('contact.location.note')}
            </p>
          </div>

          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 border border-[#c5a15b] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c5a15b] transition-all duration-300 hover:bg-[#c5a15b] hover:text-[#100e0c]"
          >
            <Navigation size={15} strokeWidth={1.5} />

            <span>{t('contact.location.directions')}</span>

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="relative mx-auto mt-20 h-px max-w-6xl bg-gradient-to-r from-transparent via-[#8f6a32]/50 to-transparent" />
    </section>
  )
}
