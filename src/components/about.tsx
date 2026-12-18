
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function About() {
  const { t } = useTranslation()

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#17130f] px-6 py-28 md:px-12 lg:px-20 lg:py-36"
    >
      {/* Brilho decorativo */}
      <div className="pointer-events-none absolute -left-48 top-1/4 h-[450px] w-[450px] rounded-full bg-[#c5a15b]/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute -right-48 bottom-0 h-[400px] w-[400px] rounded-full bg-[#c5a15b]/[0.05] blur-[140px]" />

      <div className="relative z-10 mx-auto grid max-w-[1450px] items-center gap-16 lg:grid-cols-2 lg:gap-24">

        {/* Imagem */}
        <motion.div
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative px-1 pb-8 pr-4 md:pr-8"
        >
          <div className="relative rounded-2xl bg-gradient-to-br from-[#e2c17d] via-[#8f6a32] to-[#c5a15b] p-px shadow-[0_12px_45px_rgba(197,161,91,0.12)] transition-all duration-500 hover:shadow-[0_18px_55px_rgba(197,161,91,0.24)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[15px] bg-[#211b14]">
              <img
                src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1400&q=90"
                alt="Interior sofisticado do estúdio LÚMEA"
                loading="lazy"
                className="h-full w-full object-cover transition duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#100e0c]/40 via-transparent to-[#100e0c]/10" />

              {/* Reflexo na imagem */}
              <span className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[15px]">
                <span className="absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-1000 hover:left-[150%] hover:opacity-100" />
              </span>
            </div>
          </div>

          {/* Selo LÚMEA */}
          <div className="absolute -bottom-1 -right-1 flex h-32 w-32 flex-col items-center justify-center rounded-full border-[3px] border-[#17130f] bg-gradient-to-br from-[#e2c17d] via-[#c5a15b] to-[#8f6a32] text-center text-[#17130f] shadow-[0_8px_35px_rgba(197,161,91,0.25)] md:-right-3 md:h-40 md:w-40">
            <span className="font-[var(--font-heading)] text-4xl italic drop-shadow-sm md:text-5xl">
              L.
            </span>

            <span className="mt-1 text-[8px] font-semibold tracking-[0.2em]">
              BEAUTY STUDIO
            </span>

            <span className="mt-2 h-px w-8 bg-[#17130f]/60" />
          </div>
        </motion.div>

        {/* Conteúdo */}
        <motion.div
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="py-6 lg:py-12"
        >
          {/* Eyebrow */}
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-[#8f6a32] to-[#e2c17d]" />

            <span className="text-[10px] uppercase tracking-[0.3em] text-[#c5a15b]">
              {t('about.eyebrow')}
            </span>
          </div>

          {/* Título */}
          <h2 className="max-w-[600px] font-[var(--font-heading)] text-5xl font-normal leading-[1.08] tracking-tight text-[#f2eadc] md:text-7xl">
            {t('about.title')}
          </h2>

          {/* Descrição */}
          <p className="mt-9 max-w-[490px] text-sm font-light leading-8 text-[#b8aa96] md:text-base">
            {t('about.description')}
          </p>

          {/* Frase de destaque */}
          <div className="my-12 rounded-r-xl border-l-[3px] border-[#c5a15b] bg-gradient-to-r from-[#c5a15b]/[0.10] to-transparent py-5 pl-7">
            <p className="font-[var(--font-heading)] text-2xl italic text-[#e2c17d] md:text-3xl">
              "{t('about.quote')}"
            </p>
          </div>

          {/* Botão */}
          <a
            href="#contact"
            className="group inline-flex items-center gap-5 rounded-full border border-[#c5a15b]/60 px-8 py-4 text-[10px] uppercase tracking-[0.18em] text-[#e2c17d] transition-all duration-500 hover:border-[#e2c17d] hover:bg-[#c5a15b]/10"
          >
            {t('about.button')}

            <ArrowUpRight
              size={16}
              className="transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          {/* Nota inferior */}
          <div className="mt-20 flex items-center gap-4">
            <span className="h-px w-10 bg-[#c5a15b]/70" />

            <span className="text-[9px] uppercase tracking-[0.25em] text-[#a88a55]">
              {t('about.note')}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Linha dourada inferior */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#c5a15b]/30 to-transparent" />
    </section>
  )
}
