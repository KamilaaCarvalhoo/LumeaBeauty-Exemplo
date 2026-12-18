
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles, Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'

// Caminhos relativos à pasta public, compatíveis com localhost e GitHub Pages.
const shades = [
  {
    id: 'chocolate',
    color: '#59382b',
    image: 'color-lab/chocolate.png',
  },
  {
    id: 'caramel',
    color: '#b87945',
    image: 'color-lab/caramelo.png',
  },
  {
    id: 'copper',
    color: '#a94f2d',
    image: 'color-lab/cobre.png',
  },
  {
    id: 'honeyBlonde',
    color: '#c99b55',
    image: 'color-lab/loiro-mel.png',
  },
  {
    id: 'coolBlonde',
    color: '#b9a98c',
    image: 'color-lab/loiro-frio.png',
  },
  {
    id: 'glossyBlack',
    color: '#292421',
    image: 'color-lab/preto.png',
  },
]

const getShadeImage = (image: string) =>
  `${import.meta.env.BASE_URL}${image}`

export default function ColorLab() {
  const { t } = useTranslation()
  const [selectedShade, setSelectedShade] = useState('caramel')

  const currentShade =
    shades.find((shade) => shade.id === selectedShade) ?? shades[1]

  return (
    <section
      id="color-lab"
      className="relative overflow-hidden bg-[#100e0c] px-6 py-28 text-[#f2eadc] md:px-12 lg:px-20 lg:py-36"
    >
      {/* Brilhos decorativos */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#c5a15b]/[0.07] blur-[150px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#c5a15b]/[0.05] blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        {/* Cabeçalho */}
        <div className="mb-14 text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#c5a15b]" />

            <p className="text-[10px] uppercase tracking-[0.35em] text-[#c5a15b]">
              LÚMEA BEAUTY STUDIO
            </p>

            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#c5a15b]" />
          </div>

          <h2 className="font-[var(--font-heading)] text-5xl font-normal tracking-tight text-[#f2eadc] md:text-7xl">
            LÚMEA{' '}
            <span className="italic text-[#e2c17d]">Color Lab</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm font-light leading-7 text-[#b8aa96]">
            {t('colorLab.intro')}
          </p>
        </div>

        {/* Painel principal */}
        <div className="grid overflow-hidden rounded-2xl border border-[#c5a15b]/30 bg-[#17130f] shadow-[0_25px_90px_rgba(0,0,0,0.35)] lg:grid-cols-[1.05fr_0.95fr]">

          {/* Visualização da tonalidade */}
          <div className="group relative min-h-[440px] overflow-hidden border-b border-[#c5a15b]/20 lg:min-h-[650px] lg:border-b-0 lg:border-r">
            <motion.img
              key={currentShade.id}
              src={getShadeImage(currentShade.image)}
              alt={t('colorLab.imageAlt')}
              initial={{ opacity: 0.35, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#100e0c]/95 via-[#100e0c]/15 to-[#100e0c]/20" />

            <div className="absolute inset-0 bg-gradient-to-r from-[#100e0c]/20 to-transparent" />

            {/* Identificação da experiência */}
            <div className="absolute left-6 top-6 flex items-center gap-3 rounded-full border border-[#e2c17d]/30 bg-[#100e0c]/50 px-4 py-3 backdrop-blur-md md:left-8 md:top-8">
              <Sparkles size={14} className="text-[#e2c17d]" />

              <span className="text-[9px] uppercase tracking-[0.2em] text-[#f2eadc]">
                {t('colorLab.inspiration')}
              </span>
            </div>

            {/* Nome e descrição da cor */}
            <div className="absolute bottom-8 left-7 right-7 md:bottom-12 md:left-10">
              <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-[#e2c17d]">
                {t('colorLab.selectedTone')}
              </p>

              <motion.h3
                key={`${selectedShade}-name`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="font-[var(--font-heading)] text-4xl text-[#f2eadc] md:text-6xl"
              >
                {t(`colorLab.shades.${selectedShade}.name`)}
              </motion.h3>

              <p className="mt-4 max-w-sm text-sm font-light leading-7 text-white/80">
                {t(`colorLab.shades.${selectedShade}.description`)}
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span
                  className="h-7 w-7 rounded-full border border-white/40 shadow-lg"
                  style={{ backgroundColor: currentShade.color }}
                />

                <span className="text-[9px] uppercase tracking-[0.2em] text-white/65">
                  LÚMEA COLOR SELECTION
                </span>
              </div>
            </div>
          </div>

          {/* Painel de seleção */}
          <div className="flex flex-col justify-center px-7 py-12 md:px-12 md:py-14 lg:px-14">

            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#c5a15b]" />

              <p className="text-[10px] uppercase tracking-[0.25em] text-[#c5a15b]">
                {t('colorLab.exploreTones')}
              </p>
            </div>

            <h3 className="mt-5 font-[var(--font-heading)] text-3xl font-normal leading-tight text-[#f2eadc] md:text-4xl">
              {t('colorLab.heading')}
            </h3>

            <p className="mt-4 text-sm font-light leading-7 text-[#b8aa96]">
              {t('colorLab.description')}
            </p>

            {/* Seletor de cores */}
            <div className="mt-9">
              <p className="mb-5 text-[9px] uppercase tracking-[0.2em] text-[#897b68]">
                {t('colorLab.exploreTones')}
              </p>

              <div className="grid grid-cols-3 gap-x-3 gap-y-7 sm:gap-x-5">
                {shades.map((shade) => {
                  const isSelected = selectedShade === shade.id

                  return (
                    <button
                      key={shade.id}
                      type="button"
                      onClick={() => setSelectedShade(shade.id)}
                      aria-pressed={isSelected}
                      aria-label={t(`colorLab.shades.${shade.id}.name`)}
                      className="group flex min-w-0 flex-col items-center gap-3 text-center"
                    >
                      <span
                        className={`relative flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-300 md:h-[68px] md:w-[68px] ${
                          isSelected
                            ? 'border-[#e2c17d] p-1 shadow-[0_0_25px_rgba(197,161,91,0.2)]'
                            : 'border-[#c5a15b]/20 p-1 group-hover:border-[#e2c17d]/70'
                        }`}
                      >
                        <span
                          className="h-full w-full rounded-full shadow-inner"
                          style={{ backgroundColor: shade.color }}
                        />

                        {isSelected && (
                          <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/15">
                            <Check size={17} className="text-white drop-shadow-md" />
                          </span>
                        )}
                      </span>

                      <span
                        className={`max-w-full text-[10px] leading-4 transition-colors ${
                          isSelected
                            ? 'text-[#e2c17d]'
                            : 'text-[#b8aa96] group-hover:text-[#f2eadc]'
                        }`}
                      >
                        {t(`colorLab.shades.${shade.id}.name`)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Serviço recomendado */}
            <div className="mt-10 border-t border-[#c5a15b]/20 pt-7">
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#897b68]">
                {t('colorLab.recommendedService')}
              </p>

              <motion.p
                key={`${selectedShade}-service`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="mt-3 font-[var(--font-heading)] text-2xl text-[#e2c17d]"
              >
                {t(`colorLab.shades.${selectedShade}.service`)}
              </motion.p>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="group mt-9 flex items-center justify-between rounded-sm bg-gradient-to-r from-[#b58b49] via-[#e2c17d] to-[#c5a15b] px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#17130f] shadow-[0_8px_30px_rgba(197,161,91,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(197,161,91,0.25)]"
            >
              {t('colorLab.cta')}

              <ArrowUpRight
                size={16}
                className="transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <p className="mt-5 text-[10px] font-light leading-5 text-[#897b68]">
              {t('colorLab.disclaimer')}
            </p>
          </div>
        </div>

        {/* Assinatura inferior */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-[#c5a15b]/30" />

          <span className="text-[9px] uppercase tracking-[0.3em] text-[#897b68]">
            BEAUTY WITH ESSENCE
          </span>

          <span className="h-px w-10 bg-[#c5a15b]/30" />
        </div>
      </div>
    </section>
  )
}
