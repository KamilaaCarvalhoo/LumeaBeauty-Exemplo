
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  X,
  Clock3,
  Sparkles,
  Check,
  Heart,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

const images = [
  'services/one.jpg',
  'services/2.jpg',
  'services/3.jpg',
]

// Gera caminhos compatíveis com localhost e GitHub Pages.
const getServiceImage = (index: number) =>
  `${import.meta.env.BASE_URL}${images[index]}`

const details = {
  es: [
    {
      subtitle: 'ESTILISMO Y CUIDADO CAPILAR',
      description:
        'Cada cabello tiene su propia personalidad. En LÚMEA creamos experiencias de belleza personalizadas que respetan tu estilo, realzan tus rasgos y revelan la mejor versión de tu cabello.',
      includes: [
        'Consulta personalizada sobre tu cabello y estilo',
        'Lavado profesional y preparación capilar',
        'Corte adaptado a tus facciones y preferencias',
        'Peinado y acabado profesional',
        'Recomendaciones para mantener el resultado en casa',
      ],
      benefits: [
        'Un estilo pensado para ti',
        'Más movimiento y naturalidad',
        'Acabado elegante y duradero',
      ],
      result:
        'Un cabello con movimiento, personalidad y un acabado que refleja tu estilo.',
      duration: '45–90 minutos',
      note: 'El tiempo puede variar según la longitud y las necesidades del cabello.',
    },
    {
      subtitle: 'COLORACIÓN Y TÉCNICAS EXCLUSIVAS',
      description:
        'El color es una forma de expresión. Nuestro servicio de coloración está pensado para crear tonos armoniosos, luminosos y personalizados, teniendo en cuenta tu tono de piel, tu estilo y la salud de tu cabello.',
      includes: [
        'Evaluación del color actual del cabello',
        'Asesoramiento sobre tonos y técnicas',
        'Aplicación personalizada de color',
        'Técnicas de iluminación y matización según el servicio',
        'Acabado profesional y recomendaciones de cuidado',
      ],
      benefits: [
        'Tonos personalizados y equilibrados',
        'Más luminosidad y dimensión',
        'Un resultado adaptado a tu personalidad',
      ],
      result:
        'Un color lleno de dimensión, luz y armonía, diseñado para complementar tu belleza.',
      duration: '2–4 horas',
      note: 'La duración depende de la técnica, el largo y el estado del cabello.',
    },
    {
      subtitle: 'CUIDADO FACIAL Y BIENESTAR',
      description:
        'Un momento dedicado exclusivamente a ti. Nuestros rituales faciales combinan cuidado, delicadeza y bienestar para ofrecer una experiencia relajante que ayuda a cuidar la piel y recuperar su luminosidad.',
      includes: [
        'Evaluación inicial de las necesidades de la piel',
        'Limpieza facial adaptada al tipo de piel',
        'Aplicación de productos de cuidado facial',
        'Mascarilla o tratamiento según las necesidades',
        'Finalización con hidratación y protección adecuada',
      ],
      benefits: [
        'Sensación de piel limpia y fresca',
        'Hidratación y suavidad',
        'Un momento de relajación y autocuidado',
      ],
      result:
        'Una piel con aspecto fresco, cuidado y luminoso, acompañada de una experiencia de bienestar.',
      duration: '50–75 minutos',
      note: 'El protocolo se adapta a las necesidades y características de cada piel.',
    },
  ],
  en: [
    {
      subtitle: 'HAIR STYLING & HAIR CARE',
      description:
        'Every hairstyle has its own personality. At LÚMEA, we create personalized beauty experiences that respect your style, enhance your features and reveal the best version of your hair.',
      includes: [
        'Personalized hair and style consultation',
        'Professional wash and hair preparation',
        'A haircut tailored to your features and preferences',
        'Professional styling and finishing',
        'Recommendations to maintain your look at home',
      ],
      benefits: [
        'A style designed around you',
        'More movement and natural texture',
        'An elegant, polished finish',
      ],
      result:
        'Hair with movement, personality and a finish that reflects your individual style.',
      duration: '45–90 minutes',
      note: 'Timing may vary depending on hair length and individual needs.',
    },
    {
      subtitle: 'COLORING & EXCLUSIVE TECHNIQUES',
      description:
        'Color is a form of self-expression. Our coloring service creates harmonious, luminous and personalized tones, considering your skin tone, personal style and hair condition.',
      includes: [
        'Assessment of your current hair color',
        'Consultation on shades and techniques',
        'Personalized color application',
        'Highlighting and toning techniques when appropriate',
        'Professional finish and care recommendations',
      ],
      benefits: [
        'Personalized, balanced tones',
        'More luminosity and dimension',
        'A result that reflects your personality',
      ],
      result:
        'A dimensional, luminous and harmonious color designed to complement your beauty.',
      duration: '2–4 hours',
      note: 'Timing depends on the technique, hair length and hair condition.',
    },
    {
      subtitle: 'FACIAL CARE & WELLNESS',
      description:
        'A moment dedicated entirely to you. Our facial rituals combine care, delicacy and wellbeing to create a relaxing experience that helps care for your skin and restore its natural radiance.',
      includes: [
        'Initial assessment of your skin needs',
        'Cleansing adapted to your skin type',
        'Application of facial care products',
        'Mask or treatment according to your needs',
        'Finishing with appropriate hydration and protection',
      ],
      benefits: [
        'A clean and refreshed feeling',
        'Hydration and softness',
        'A moment of relaxation and self-care',
      ],
      result:
        'Skin that looks fresh, cared for and radiant, alongside a relaxing wellness experience.',
      duration: '50–75 minutes',
      note: 'The treatment is adapted to each client’s skin needs and characteristics.',
    },
  ],
  pt: [
    {
      subtitle: 'ESTILO E CUIDADO CAPILAR',
      description:
        'Cada cabelo tem sua própria personalidade. No LÚMEA, criamos experiências de beleza personalizadas que respeitam seu estilo, valorizam seus traços e revelam a melhor versão do seu cabelo.',
      includes: [
        'Consultoria personalizada sobre cabelo e estilo',
        'Lavagem profissional e preparação capilar',
        'Corte adaptado aos seus traços e preferências',
        'Finalização e penteado profissional',
        'Orientações para manter o resultado em casa',
      ],
      benefits: [
        'Um estilo pensado para você',
        'Mais movimento e naturalidade',
        'Acabamento elegante e duradouro',
      ],
      result:
        'Cabelos com movimento, personalidade e uma finalização que representa seu estilo.',
      duration: '45–90 minutos',
      note: 'O tempo pode variar conforme o comprimento e as necessidades do cabelo.',
    },
    {
      subtitle: 'COLORAÇÃO E TÉCNICAS EXCLUSIVAS',
      description:
        'A cor é uma forma de expressão. Nosso serviço de coloração foi pensado para criar tons harmoniosos, luminosos e personalizados, considerando seu tom de pele, seu estilo e a saúde dos fios.',
      includes: [
        'Avaliação da cor atual do cabelo',
        'Consultoria sobre tons e técnicas',
        'Aplicação personalizada da coloração',
        'Técnicas de iluminação e matização conforme o serviço',
        'Finalização profissional e orientações de cuidado',
      ],
      benefits: [
        'Tons personalizados e equilibrados',
        'Mais luminosidade e dimensão',
        'Um resultado alinhado à sua personalidade',
      ],
      result:
        'Uma cor com dimensão, luminosidade e harmonia, criada para valorizar sua beleza.',
      duration: '2–4 horas',
      note: 'A duração depende da técnica, do comprimento e do estado dos fios.',
    },
    {
      subtitle: 'CUIDADO FACIAL E BEM-ESTAR',
      description:
        'Um momento dedicado inteiramente a você. Nossos rituais faciais combinam cuidado, delicadeza e bem-estar para proporcionar uma experiência relaxante que ajuda a cuidar da pele e recuperar sua luminosidade.',
      includes: [
        'Avaliação inicial das necessidades da pele',
        'Limpeza facial adaptada ao tipo de pele',
        'Aplicação de produtos de cuidado facial',
        'Máscara ou tratamento conforme a necessidade',
        'Finalização com hidratação e proteção adequadas',
      ],
      benefits: [
        'Sensação de pele limpa e renovada',
        'Hidratação e maciez',
        'Um momento de relaxamento e autocuidado',
      ],
      result:
        'Uma pele com aparência fresca, cuidada e luminosa, acompanhada de uma experiência de bem-estar.',
      duration: '50–75 minutos',
      note: 'O protocolo é adaptado às necessidades e características de cada pele.',
    },
  ],
}

const modalLabels = {
  es: {
    includes: '¿Qué incluye la experiencia?',
    benefits: 'Beneficios',
    result: 'El resultado',
    duration: 'Duración estimada',
    book: 'RESERVAR MI EXPERIENCIA',
    close: 'Cerrar',
    brand: 'UNA EXPERIENCIA DE BELLEZA',
  },
  en: {
    includes: 'What does the experience include?',
    benefits: 'Benefits',
    result: 'The result',
    duration: 'Estimated duration',
    book: 'BOOK MY EXPERIENCE',
    close: 'Close',
    brand: 'A BEAUTY EXPERIENCE',
  },
  pt: {
    includes: 'O que está incluído na experiência?',
    benefits: 'Benefícios',
    result: 'O resultado',
    duration: 'Duração estimada',
    book: 'AGENDAR MINHA EXPERIÊNCIA',
    close: 'Fechar',
    brand: 'UMA EXPERIÊNCIA DE BELEZA',
  },
}

export default function Services() {
  const { t, i18n } = useTranslation()
  const [selectedService, setSelectedService] = useState<number | null>(null)

  const language = i18n.language.split('-')[0] as keyof typeof details
  const currentDetails = details[language] || details.es
  const labels = modalLabels[language] || modalLabels.es

  const services = t('services.items', {
    returnObjects: true,
  }) as {
    number: string
    name: string
    description: string
  }[]

  const closeModal = () => setSelectedService(null)

  return (
    <>
      <section
        id="services"
        className="relative overflow-hidden bg-[#100e0c] px-6 py-28 md:px-12 lg:px-20 lg:py-36"
      >
        {/* Brilho decorativo */}
        <div className="pointer-events-none absolute -left-52 top-40 h-[500px] w-[500px] rounded-full bg-[#c5a15b]/[0.06] blur-[150px]" />
        <div className="pointer-events-none absolute -right-52 bottom-20 h-[500px] w-[500px] rounded-full bg-[#c5a15b]/[0.05] blur-[150px]" />

        <div className="relative z-10 mx-auto max-w-[1450px]">
          {/* Cabeçalho */}
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-12 bg-gradient-to-r from-[#8f6a32] to-[#e2c17d]" />

                <span className="text-[10px] uppercase tracking-[0.3em] text-[#c5a15b]">
                  {t('services.eyebrow')}
                </span>
              </div>

              <h2 className="max-w-[650px] font-[var(--font-heading)] text-5xl font-normal leading-[1.05] text-[#f2eadc] md:text-7xl">
                {t('services.title')}
              </h2>
            </div>

            <p className="max-w-[360px] text-sm font-light leading-7 text-[#b8aa96]">
              {t('services.description')}
            </p>
          </div>

          {/* Cards de serviços */}
          <div className="grid gap-12 md:grid-cols-3 md:gap-7">
            {services.map((service, index) => (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="group min-w-0"
              >
                {/* Imagem com moldura dourada */}
                <div className="relative mb-7 rounded-2xl bg-gradient-to-br from-[#e2c17d] via-[#8f6a32] to-[#c5a15b] p-px shadow-[0_10px_40px_rgba(197,161,91,0.08)] transition-all duration-700 group-hover:shadow-[0_15px_50px_rgba(197,161,91,0.2)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[15px] bg-[#211b14]">
                    <img
                      src={getServiceImage(index)}
                      alt={service.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-1000 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#100e0c]/90 via-[#100e0c]/10 to-[#100e0c]/10 opacity-80 transition duration-500 group-hover:opacity-100" />

                    <span className="absolute left-5 top-5 z-10 text-[10px] font-medium tracking-[0.2em] text-[#e2c17d]">
                      {service.number}
                    </span>

                    {/* Reflexo ao passar o mouse */}
                    <span className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[15px]">
                      <span className="absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[150%] group-hover:opacity-100" />
                    </span>

                    <div className="absolute bottom-5 left-5 z-10">
                      <span className="text-[9px] tracking-[0.25em] text-[#e2c17d]">
                        LÚMEA BEAUTY STUDIO
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="font-[var(--font-heading)] text-3xl font-normal text-[#f2eadc] transition-colors duration-300 group-hover:text-[#e2c17d] md:text-4xl">
                  {service.name}
                </h3>

                <p className="mt-4 max-w-[380px] text-sm font-light leading-7 text-[#b8aa96]">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedService(index)}
                  className="group/link mt-7 inline-flex items-center gap-3 rounded-full border border-[#c5a15b]/50 px-5 py-3 text-[9px] uppercase tracking-[0.2em] text-[#e2c17d] transition-all duration-500 hover:border-[#e2c17d] hover:bg-[#c5a15b]/10"
                >
                  {t('services.discover')}

                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                  />
                </button>
              </motion.article>
            ))}
          </div>

          {/* Botão final */}
          <div className="mt-20 flex justify-center">
            <a
              href="#contact"
              className="group flex items-center gap-4 rounded-full border border-[#c5a15b]/60 px-9 py-5 text-[10px] uppercase tracking-[0.2em] text-[#e2c17d] transition-all duration-500 hover:border-[#e2c17d] hover:bg-[#c5a15b]/10"
            >
              {t('services.explore')}

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Modal de detalhes */}
      <AnimatePresence>
        {selectedService !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080706]/85 px-4 py-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#c5a15b]/50 bg-[#17130f] shadow-[0_25px_100px_rgba(0,0,0,0.65)]"
              initial={{ opacity: 0, y: 35, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                aria-label={labels.close}
                onClick={closeModal}
                className="absolute right-5 top-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#c5a15b]/50 bg-[#17130f]/90 text-[#e2c17d] shadow-sm transition hover:bg-[#c5a15b] hover:text-[#17130f]"
              >
                <X size={19} />
              </button>

              <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
                {/* Imagem do modal */}
                <div className="relative min-h-[280px] overflow-hidden lg:min-h-full">
                  <img
                    src={getServiceImage(selectedService)}
                    alt={services[selectedService].name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#100e0c]/90 via-[#100e0c]/20 to-[#100e0c]/10" />

                  <div className="absolute bottom-8 left-7 right-7 text-[#f2eadc] md:bottom-12 md:left-10">
                    <span className="text-[10px] tracking-[0.3em] text-[#e2c17d]">
                      {labels.brand}
                    </span>

                    <h2 className="mt-4 font-[var(--font-heading)] text-4xl leading-tight md:text-5xl">
                      {services[selectedService].name}
                    </h2>

                    <p className="mt-4 text-xs tracking-[0.15em] text-white/75">
                      LÚMEA BEAUTY STUDIO
                    </p>
                  </div>
                </div>

                {/* Informações do serviço */}
                <div className="p-7 md:p-10 lg:p-12">
                  <div className="mb-7 flex items-center gap-3">
                    <span className="h-px w-10 bg-[#c5a15b]" />

                    <span className="text-[9px] tracking-[0.25em] text-[#c5a15b]">
                      {currentDetails[selectedService].subtitle}
                    </span>
                  </div>

                  <h2
                    id="service-modal-title"
                    className="font-[var(--font-heading)] text-3xl leading-tight text-[#f2eadc] md:text-4xl"
                  >
                    {services[selectedService].name}
                  </h2>

                  <p className="mt-5 text-sm font-light leading-8 text-[#b8aa96]">
                    {currentDetails[selectedService].description}
                  </p>

                  <div className="my-8 h-px bg-gradient-to-r from-[#c5a15b]/70 via-[#c5a15b]/30 to-transparent" />

                  {/* O que está incluído */}
                  <div>
                    <div className="mb-5 flex items-center gap-3">
                      <Sparkles size={17} className="text-[#c5a15b]" />

                      <h3 className="font-[var(--font-heading)] text-xl text-[#f2eadc]">
                        {labels.includes}
                      </h3>
                    </div>

                    <ul className="space-y-3">
                      {currentDetails[selectedService].includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm font-light leading-6 text-[#b8aa96]"
                        >
                          <Check
                            size={15}
                            className="mt-1 shrink-0 text-[#c5a15b]"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefícios */}
                  <div className="mt-9 rounded-xl border border-[#c5a15b]/30 bg-gradient-to-br from-[#292117] to-[#1c1711] p-5">
                    <div className="mb-4 flex items-center gap-3">
                      <Heart size={17} className="text-[#c5a15b]" />

                      <h3 className="font-[var(--font-heading)] text-xl text-[#f2eadc]">
                        {labels.benefits}
                      </h3>
                    </div>

                    <ul className="space-y-2">
                      {currentDetails[selectedService].benefits.map((item) => (
                        <li
                          key={item}
                          className="text-xs font-light leading-6 text-[#b8aa96]"
                        >
                          <span className="mr-2 text-[#c5a15b]">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Resultado */}
                  <div className="mt-8">
                    <span className="text-[9px] tracking-[0.25em] text-[#c5a15b]">
                      {labels.result}
                    </span>

                    <p className="mt-3 font-[var(--font-heading)] text-xl italic leading-8 text-[#e2c17d]">
                      {currentDetails[selectedService].result}
                    </p>
                  </div>

                  {/* Duração */}
                  <div className="mt-8 flex items-start gap-3 border-t border-[#c5a15b]/20 pt-6">
                    <Clock3
                      size={19}
                      className="mt-1 shrink-0 text-[#c5a15b]"
                    />

                    <div>
                      <span className="block text-[9px] tracking-[0.2em] text-[#c5a15b]">
                        {labels.duration}
                      </span>

                      <span className="mt-1 block font-[var(--font-heading)] text-lg text-[#f2eadc]">
                        {currentDetails[selectedService].duration}
                      </span>

                      <p className="mt-2 text-[10px] font-light leading-5 text-[#897b68]">
                        {currentDetails[selectedService].note}
                      </p>
                    </div>
                  </div>

                  {/* Agendamento */}
                  <a
                    href="#contact"
                    onClick={closeModal}
                    className="mt-8 flex w-full items-center justify-center gap-4 rounded-full bg-gradient-to-r from-[#b58b49] via-[#e2c17d] to-[#c5a15b] px-6 py-5 text-center text-[9px] font-semibold tracking-[0.2em] text-[#17130f] shadow-[0_8px_30px_rgba(197,161,91,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(197,161,91,0.25)]"
                  >
                    {labels.book}
                    <ArrowUpRight size={16} />
                  </a>

                  <p className="mt-4 text-center text-[9px] tracking-[0.15em] text-[#897b68]">
                    LÚMEA BEAUTY STUDIO · BEAUTY WITH ESSENCE
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
