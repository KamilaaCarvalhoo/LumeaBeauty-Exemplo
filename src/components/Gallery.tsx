
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const photos = [
  { id: 1, category: 'hair', title: 'Brunette Glow', image: '/gallery/brunette-glow.png', backImage: '/gallery/brunette-glow-back.png' },
  { id: 2, category: 'color', title: 'Color Perfection', image: '/gallery/color-perfection.jpg', backImage: '/gallery/color-perfection-back.jpg' },
  { id: 3, category: 'skin', title: 'Skin Ritual', image: '/gallery/skin-ritual.png', backImage: '/gallery/skin-ritual-back.png' },
  { id: 4, category: 'hair', title: 'Soft Waves', image: '/gallery/soft-waves.png', backImage: '/gallery/soft-waves-back.png' },
  { id: 5, category: 'hair', title: 'Copper Red', image: '/gallery/copper-red.png', backImage: '/gallery/copper-red-back.png' },
  { id: 6, category: 'hair', title: 'Black Layers', image: '/gallery/black-layered.png', backImage: '/gallery/black-layered-back.png' },
  { id: 8, category: 'hair', title: 'Hair Treatment', image: '/gallery/hair-treatment.png', backImage: '/gallery/hair-treatment-back.png' },
  { id: 9, category: 'hair', title: 'Blowout', image: '/gallery/blowout.png', backImage: '/gallery/blowout-back.png' },
  { id: 10, category: 'hair', title: 'Completion', image: '/gallery/finalizacao.png', backImage: '/gallery/finalizacao-back.png' },
  { id: 11, category: 'color', title: 'Golden Glow', image: '/gallery/Golden-Glow.png', backImage: '/gallery/Golden-Glow-back.png' },
  { id: 12, category: 'hair', title: 'Silken Elegance', image: '/gallery/Silken-Elegance.png', backImage: '/gallery/Silken-Elegance-back.png' },
  { id: 13, category: 'hair', title: 'Golden Hour Glow', image: '/gallery/Golden-Hour-Glow.png', backImage: '/gallery/Golden-Hour-Glow-back.png' },
]

const categories = {
  es: [
    { id: 'all', label: 'Todo' },
    { id: 'hair', label: 'Cabello' },
    { id: 'color', label: 'Coloración' },
    { id: 'skin', label: 'Piel' },
    { id: 'beauty', label: 'Belleza' },
  ],
  en: [
    { id: 'all', label: 'All' },
    { id: 'hair', label: 'Hair' },
    { id: 'color', label: 'Color' },
    { id: 'skin', label: 'Skin' },
    { id: 'beauty', label: 'Beauty' },
  ],
  pt: [
    { id: 'all', label: 'Todas' },
    { id: 'hair', label: 'Cabelo' },
    { id: 'color', label: 'Coloração' },
    { id: 'skin', label: 'Pele' },
    { id: 'beauty', label: 'Beleza' },
  ],
}

const photoDetails = {
  es: {
    11: {
      title: 'Brillo Dorado',
      description: 'Reflejos dorados que iluminan el cabello y aportan profundidad al color. La combinación de tonos cálidos crea un acabado luminoso y natural.',
    },
    12: {
      title: 'Elegancia Sedosa',
      description: 'Un corte y acabado que resaltan la caída natural del cabello. Las líneas suaves ayudan a crear una apariencia elegante, con movimiento y una textura visualmente ligera.',
    },
    13: {
      title: 'Brillo de la Hora Dorada',
      description: 'Cortes que combinan movimiento, elegancia y versatilidad.',
    },
  },
  en: {
    11: {
      title: 'Golden Glow',
      description: 'Golden highlights brighten the hair and add depth to the color. Warm tones work together to create a luminous, natural-looking finish.',
    },
    12: {
      title: 'Silken Elegance',
      description: 'A cut and finish that highlight the hair’s natural flow. Soft lines create an elegant look with movement and a visually lightweight texture.',
    },
    13: {
      title: 'Golden Hour Glow',
      description: 'Haircuts that combine movement, elegance, and versatility.',
    },
  },
  pt: {
    11: {
      title: 'Brilho Dourado',
      description: 'Reflexos dourados iluminam os fios e dão mais profundidade à coloração. A combinação de tons quentes cria um resultado luminoso, natural e cheio de dimensão.',
    },
    12: {
      title: 'Elegância Sedosa',
      description: 'Um corte e uma finalização que valorizam o caimento natural dos fios. As linhas suaves ajudam a criar um visual elegante, com movimento e uma textura leve.',
    },
    13: {
      title: 'Brilho da Hora Dourada',
      description: 'Cortes que combinam movimento, elegância e versatilidade.',
    },
  },
}

const featuredDetails = {
  es: [
    { title: 'Corte en Capas', description: 'Movimiento, ligereza y volumen' },
    { title: 'Largo y Liso', description: 'Elegancia y sofisticación' },
    { title: 'Long Bob Texturizado', description: 'Modernidad y versatilidad' },
  ],
  en: [
    { title: 'Layered Cut', description: 'Movement, lightness and volume' },
    { title: 'Long Straight Hair', description: 'Elegance and sophistication' },
    { title: 'Textured Long Bob', description: 'Modernity and versatility' },
  ],
  pt: [
    { title: 'Repicado em Camadas', description: 'Movimento, leveza e volume' },
    { title: 'Reto Longo', description: 'Elegância e sofisticação' },
    { title: 'Long Bob Texturizado', description: 'Modernidade e versatilidade' },
  ],
}

type Photo = (typeof photos)[number]
type Language = keyof typeof categories

export default function Gallery() {
  const { t, i18n } = useTranslation()
  const [active, setActive] = useState('all')
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)

  const activeLanguage = (i18n.resolvedLanguage || i18n.language).toLowerCase()

  const currentLanguage: Language = activeLanguage.startsWith('pt')
    ? 'pt'
    : activeLanguage.startsWith('en')
      ? 'en'
      : 'es'

  const filters = categories[currentLanguage]

  const filteredPhotos = photos.filter(
    (photo) => active === 'all' || photo.category === active,
  )

  const featuredIds = [11, 12, 13]

  const featuredPhotos = filteredPhotos.filter((photo) =>
    featuredIds.includes(photo.id),
  )

  const regularPhotos = filteredPhotos.filter(
    (photo) => !featuredIds.includes(photo.id),
  )

  // Imagens locais em /public precisam respeitar a base do Vite
  // para funcionar tanto no localhost quanto no GitHub Pages.
  const getImageSrc = (image: string) =>
    image.startsWith('/')
      ? `${import.meta.env.BASE_URL}${image.replace(/^\/+/, '')}`
      : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=1200&q=85`

  const getPhotoDetails = (photo: Photo) =>
    photoDetails[currentLanguage][photo.id as keyof typeof photoDetails.pt]

  const renderPhoto = (photo: Photo, featured = false) => {
    const isFeatured = featuredIds.includes(photo.id)
    const details = isFeatured ? getPhotoDetails(photo) : null

    return (
      <motion.article
        layout
        key={photo.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.4 }}
        className="group relative min-w-0 overflow-hidden rounded-2xl border border-[#c5a15b]/30 bg-[#211b14] p-px shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all duration-500 hover:border-[#e2c17d]/80 hover:shadow-[0_14px_40px_rgba(197,161,91,0.14)]"
      >
        <button
          type="button"
          onClick={() => isFeatured && setSelectedPhoto(photo)}
          aria-label={details?.title || 'LÚMEA Beauty Studio'}
          className={`block w-full text-left ${isFeatured ? 'cursor-pointer' : 'cursor-default'}`}
        >
          <div
            className={`relative overflow-hidden rounded-[15px] bg-[#211b14] ${
              featured ? 'aspect-[5/4] md:aspect-[16/10]' : 'aspect-[4/5]'
            }`}
          >
            <img
              src={getImageSrc(photo.image)}
              alt={details?.title || 'LÚMEA Beauty Studio'}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
            />

            <img
              src={getImageSrc(photo.backImage)}
              alt={details ? `${details.title} — back view` : 'LÚMEA Beauty Studio'}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#100e0c]/35 via-transparent to-[#100e0c]/10 opacity-60 transition duration-500 group-hover:opacity-100" />

            {isFeatured && (
              <>
                <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />

                <div className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-[#e2c17d]/60 bg-[#17130f]/85 text-[#e2c17d] opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={17} />
                </div>

                <span className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[15px]">
                  <span className="absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[150%] group-hover:opacity-100" />
                </span>
              </>
            )}

            {!isFeatured && (
              <div className="absolute bottom-4 left-4">
                <span className="rounded-full border border-white/20 bg-[#100e0c]/45 px-3 py-2 text-[8px] tracking-[0.2em] text-white/90 backdrop-blur-sm">
                  LÚMEA
                </span>
              </div>
            )}
          </div>

          {isFeatured && details && (
            <div className="flex items-center justify-between gap-2 px-3 py-4">
              <h3
                className={`font-[var(--font-heading)] text-[#f2eadc] transition-colors group-hover:text-[#e2c17d] ${
                  featured ? 'text-2xl md:text-3xl' : 'text-lg md:text-2xl'
                }`}
              >
                {details.title}
              </h3>

              <span className="shrink-0 text-[9px] font-medium tracking-[0.2em] text-[#c5a15b]">
                {String(photo.id).padStart(2, '0')}
              </span>
            </div>
          )}
        </button>
      </motion.article>
    )
  }

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#100e0c] px-6 py-28 md:px-12 lg:px-20 lg:py-36"
    >
      {/* Luzes decorativas */}
      <div className="pointer-events-none absolute -left-48 top-20 h-[450px] w-[450px] rounded-full bg-[#c5a15b]/[0.05] blur-[140px]" />
      <div className="pointer-events-none absolute -right-48 bottom-20 h-[450px] w-[450px] rounded-full bg-[#c5a15b]/[0.06] blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1450px]">
        {/* Cabeçalho */}
        <div className="mb-14">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-[#8f6a32] to-[#e2c17d]" />

            <span className="text-[10px] uppercase tracking-[0.3em] text-[#c5a15b]">
              {t('gallery.eyebrow')}
            </span>
          </div>

          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <h2 className="max-w-[700px] font-[var(--font-heading)] text-5xl leading-[1.05] text-[#f2eadc] md:text-7xl">
              {t('gallery.title')}
            </h2>

            <p className="max-w-[350px] text-sm font-light leading-7 text-[#b8aa96]">
              {t('gallery.description')}
            </p>
          </div>
        </div>

        {/* Filtros */}
        <div className="mb-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-[#c5a15b]/20 pb-5">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActive(filter.id)}
              aria-pressed={active === filter.id}
              className={`relative pb-2 text-[10px] uppercase tracking-[0.17em] transition ${
                active === filter.id
                  ? 'text-[#e2c17d]'
                  : 'text-[#897b68] hover:text-[#f2eadc]'
              }`}
            >
              {filter.label}

              {active === filter.id && (
                <motion.span
                  layoutId="gallery-filter"
                  className="absolute bottom-0 left-0 h-px w-full bg-[#e2c17d]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Galeria */}
        <AnimatePresence mode="popLayout">
          {regularPhotos.length > 0 && (
            <motion.div
              layout
              className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6"
            >
              {regularPhotos.map((photo) => renderPhoto(photo))}
            </motion.div>
          )}

          {featuredPhotos.length > 0 && (
            <motion.div
              layout
              className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6"
            >
              {featuredPhotos.map((photo) => renderPhoto(photo, true))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Frase e botão */}
        <div className="mt-16 flex flex-col items-center gap-6 text-center">
          <p className="font-[var(--font-heading)] text-3xl italic text-[#e2c17d] md:text-4xl">
            {t('gallery.quote')}
          </p>

          <a
            href="#contact"
            className="group flex items-center gap-4 rounded-full border border-[#c5a15b]/60 px-9 py-5 text-[10px] uppercase tracking-[0.2em] text-[#e2c17d] transition duration-500 hover:border-[#e2c17d] hover:bg-[#c5a15b]/10"
          >
            {t('gallery.button')}

            <ArrowUpRight
              size={15}
              className="transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>

      {/* Modal de detalhes */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080706]/90 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={getPhotoDetails(selectedPhoto).title}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#c5a15b]/40 bg-[#17130f] p-5 shadow-[0_25px_100px_rgba(0,0,0,0.65)] md:p-8"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#c5a15b]/50 bg-[#17130f]/90 text-[#e2c17d] transition hover:bg-[#c5a15b] hover:text-[#17130f]"
              >
                <X size={20} />
              </button>

              <img
                src={getImageSrc(selectedPhoto.image)}
                alt={getPhotoDetails(selectedPhoto).title}
                className="mb-6 max-h-[55vh] w-full rounded-xl border border-[#c5a15b]/20 object-contain"
              />

              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#c5a15b]" />

                <span className="text-[9px] uppercase tracking-[0.25em] text-[#c5a15b]">
                  LÚMEA BEAUTY STUDIO
                </span>
              </div>

              <h2 className="mb-3 pr-12 font-[var(--font-heading)] text-2xl text-[#f2eadc] md:text-4xl">
                {getPhotoDetails(selectedPhoto).title}
              </h2>

              <p className="mb-5 max-w-3xl text-sm font-light leading-7 text-[#b8aa96]">
                {getPhotoDetails(selectedPhoto).description}
              </p>

              {selectedPhoto.id === 13 && (
                <div className="grid gap-5 border-t border-[#c5a15b]/20 pt-6 md:grid-cols-3">
                  {featuredDetails[currentLanguage].map((detail) => (
                    <div
                      key={detail.title}
                      className="border-t border-[#c5a15b]/50 pt-4"
                    >
                      <h3 className="mb-2 font-[var(--font-heading)] text-xl text-[#e2c17d]">
                        {detail.title}
                      </h3>

                      <p className="text-sm leading-6 text-[#b8aa96]">
                        {detail.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Linha dourada inferior */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#c5a15b]/30 to-transparent" />
    </section>
  )
}
