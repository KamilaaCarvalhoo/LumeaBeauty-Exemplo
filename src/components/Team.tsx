
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const professionals = [
  {
    name: 'Elena Martín',
    role: 'team.role1',
    description: 'team.description1',
    image:
      'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Sofia Laurent',
    role: 'team.role2',
    description: 'team.description2',
    image:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Valentina Ruiz',
    role: 'team.role3',
    description: 'team.description3',
    image:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Camila Torres',
    role: 'team.role4',
    description: 'team.description4',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
  },
]

export default function Team() {
  const { t } = useTranslation()
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    if (!isModalOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isModalOpen])

  return (
    <section
      id="team"
      className="relative overflow-hidden bg-[#17130f] px-6 py-28 md:px-12 lg:px-20 lg:py-36"
    >
      {/* Brilhos decorativos */}
      <div className="pointer-events-none absolute -left-48 top-20 h-[450px] w-[450px] rounded-full bg-[#c5a15b]/[0.05] blur-[140px]" />
      <div className="pointer-events-none absolute -right-48 bottom-0 h-[450px] w-[450px] rounded-full bg-[#c5a15b]/[0.06] blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1450px]">
        {/* Cabeçalho */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-gradient-to-r from-[#8f6a32] to-[#e2c17d]" />

              <span className="text-[10px] uppercase tracking-[0.3em] text-[#c5a15b]">
                {t('team.eyebrow')}
              </span>
            </div>

            <h2 className="max-w-[650px] font-[var(--font-heading)] text-5xl leading-[1.05] text-[#f2eadc] md:text-7xl">
              {t('team.title')}
            </h2>
          </div>

          <p className="max-w-[340px] text-sm font-light leading-7 text-[#b8aa96]">
            {t('team.description')}
          </p>
        </div>

        {/* Cards dos profissionais */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {professionals.map((person, index) => (
            <motion.article
              key={person.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="group min-w-0"
            >
              {/* Imagem */}
              <div className="relative rounded-2xl bg-gradient-to-br from-[#e2c17d] via-[#8f6a32] to-[#c5a15b] p-px shadow-[0_8px_30px_rgba(197,161,91,0.08)] transition-all duration-500 group-hover:shadow-[0_14px_40px_rgba(197,161,91,0.2)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[15px] bg-[#211b14]">
                  <img
                    src={person.image}
                    alt={`${person.name} — ${t(person.role)}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#100e0c]/95 via-[#100e0c]/10 to-transparent opacity-80 transition duration-500 group-hover:opacity-100" />

                  {/* Informações sobre a foto */}
                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                    <div className="translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                      <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#e2c17d]">
                        {t(person.role)}
                      </p>

                      <h3 className="font-[var(--font-heading)] text-xl text-[#f2eadc] md:text-2xl">
                        {person.name}
                      </h3>
                    </div>

                    <span className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c5a15b]/60 bg-[#17130f]/80 text-[#e2c17d] backdrop-blur-sm transition duration-500 group-hover:-translate-y-1 group-hover:rotate-45">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>

                  {/* Reflexo */}
                  <span className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[15px]">
                    <span className="absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[150%] group-hover:opacity-100" />
                  </span>
                </div>
              </div>

              {/* Rodapé do card */}
              <div className="mt-5 flex items-center justify-between gap-3 border-b border-[#c5a15b]/20 pb-4">
                <div className="min-w-0">
                  <h3 className="font-[var(--font-heading)] text-xl text-[#f2eadc] transition-colors duration-300 group-hover:text-[#e2c17d] md:text-2xl">
                    {person.name}
                  </h3>

                  <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-[#897b68]">
                    {t(person.role)}
                  </p>
                </div>

                <span className="shrink-0 text-[10px] font-medium tracking-[0.2em] text-[#c5a15b]">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Botão para conhecer a equipe */}
        <div className="mt-20 flex justify-center">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="group flex items-center gap-5 rounded-full border border-[#c5a15b]/60 px-9 py-5 text-[10px] uppercase tracking-[0.2em] text-[#e2c17d] transition-all duration-500 hover:border-[#e2c17d] hover:bg-[#c5a15b]/10"
          >
            {t('team.button')}

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>

      {/* Modal da equipe */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080706]/90 px-4 py-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="team-modal-title"
              initial={{ opacity: 0, y: 25, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#c5a15b]/40 bg-[#17130f] p-6 shadow-[0_25px_100px_rgba(0,0,0,0.65)] md:p-10"
            >
              {/* Fechar */}
              <button
                type="button"
                aria-label={t('team.close')}
                onClick={() => setIsModalOpen(false)}
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#c5a15b]/50 text-[#e2c17d] transition hover:bg-[#c5a15b] hover:text-[#17130f]"
              >
                <X size={18} />
              </button>

              {/* Cabeçalho do modal */}
              <div className="mb-8 pr-12">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#c5a15b]" />

                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#c5a15b]">
                    {t('team.eyebrow')}
                  </p>
                </div>

                <h2
                  id="team-modal-title"
                  className="font-[var(--font-heading)] text-4xl text-[#f2eadc] md:text-5xl"
                >
                  {t('team.title')}
                </h2>

                <p className="mt-4 max-w-2xl text-sm font-light leading-7 text-[#b8aa96]">
                  {t('team.modalDescription')}
                </p>
              </div>

              {/* Biografias */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {professionals.map((person, index) => (
                  <article
                    key={person.name}
                    className="flex flex-col gap-4 rounded-xl border border-[#c5a15b]/20 bg-[#211b14] p-4 transition duration-300 hover:border-[#c5a15b]/50 sm:flex-row"
                  >
                    <img
                      src={person.image}
                      alt={person.name}
                      loading="lazy"
                      decoding="async"
                      className="h-48 w-full rounded-lg object-cover sm:h-40 sm:w-32"
                    />

                    <div className="flex-1">
                      <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#c5a15b]">
                        {t(person.role)}
                      </p>

                      <h3 className="font-[var(--font-heading)] text-2xl text-[#f2eadc]">
                        {person.name}
                      </h3>

                      <p className="mt-3 text-sm font-light leading-6 text-[#b8aa96]">
                        {t(person.description)}
                      </p>

                      <span className="mt-4 block text-[10px] tracking-[0.2em] text-[#c5a15b]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              {/* Assinatura */}
              <div className="mt-8 flex items-center justify-center gap-4 border-t border-[#c5a15b]/20 pt-7">
                <span className="h-px w-8 bg-[#c5a15b]/50" />

                <span className="text-[9px] uppercase tracking-[0.3em] text-[#897b68]">
                  LÚMEA BEAUTY STUDIO
                </span>

                <span className="h-px w-8 bg-[#c5a15b]/50" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
