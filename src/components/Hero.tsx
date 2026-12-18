
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section
      id="home"
      className="relative flex min-h-[760px] h-screen items-center overflow-hidden bg-[#100e0c]"
    >
      {/* Imagem de fundo */}
      <div
        className="absolute inset-0 scale-[1.02] bg-cover bg-center"
        style={{
          backgroundImage: "url('/lumea-hero.png')",
        }}
      />

      {/* Camadas de contraste */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#100e0c]/95 via-[#100e0c]/65 to-[#100e0c]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#100e0c]/75 via-transparent to-[#100e0c]/20" />

      {/* Brilho dourado sutil */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-[#c5a15b]/[0.07] blur-[140px]" />

      {/* Conteúdo principal */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-7 pt-24 md:px-16 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-[850px]"
        >
          {/* Eyebrow */}
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-14 bg-gradient-to-r from-[#8f6a32] to-[#e2c17d]" />

            <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#e2c17d]">
              {t('hero.eyebrow')}
            </p>
          </div>

          {/* Título */}
          <h1 className="max-w-[850px] font-[var(--font-heading)] text-6xl font-normal leading-[0.98] tracking-[-0.035em] text-[#f2eadc] sm:text-7xl md:text-8xl lg:text-[112px]">
            {t('hero.title')}
          </h1>

          {/* Descrição */}
          <p className="mt-9 max-w-[440px] text-sm font-light leading-8 tracking-wide text-[#d1c4b2] md:text-base">
            {t('hero.description')}
          </p>

          {/* Botões */}
          <div className="mt-11 flex flex-wrap items-center gap-7">
            <a
              href="#services"
              className="group flex items-center gap-5 rounded-sm bg-gradient-to-r from-[#b58b49] via-[#e2c17d] to-[#c5a15b] px-7 py-5 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#17130f] shadow-[0_8px_35px_rgba(197,161,91,0.18)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_12px_45px_rgba(197,161,91,0.3)]"
            >
              {t('hero.button')}

              <ArrowUpRight
                size={15}
                className="transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="group flex items-center gap-3 border-b border-[#c5a15b]/50 pb-2 text-[10px] uppercase tracking-[0.17em] text-[#f2eadc] transition duration-300 hover:border-[#e2c17d] hover:text-[#e2c17d]"
            >
              {t('hero.secondary')}

              <ArrowUpRight
                size={13}
                className="opacity-0 transition duration-300 group-hover:translate-x-1 group-hover:opacity-100"
              />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Rodapé do Hero */}
      <div className="absolute bottom-10 left-7 right-7 z-10 flex items-end justify-between text-[9px] tracking-[0.25em] text-[#d1c4b2] md:left-16 md:right-16 lg:left-24 lg:right-24">
        <span className="max-w-[45%] uppercase">
          {t('hero.location')}
        </span>

        <a
          href="#services"
          className="group flex items-center gap-3 uppercase transition-colors duration-300 hover:text-[#e2c17d]"
        >
          <span>SCROLL TO EXPLORE</span>

          <ArrowDown
            size={15}
            className="text-[#c5a15b] transition-transform duration-300 group-hover:translate-y-1"
          />
        </a>
      </div>

      {/* Detalhe decorativo */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#c5a15b]/40 to-transparent" />
    </section>
  )
}
