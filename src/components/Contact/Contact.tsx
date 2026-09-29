import { motion } from 'framer-motion'
import { Briefcase, MapPin } from 'lucide-react'
import { site } from '@/data/site'
import { fadeInUp, staggerContainer, viewportOnce } from '@/lib/motion'
import { Card } from '@/components/UI/Card'
import { Section, SectionHeading } from '@/components/UI/Section'
import { ContactForm } from './ContactForm'
import { SocialLinks } from './SocialLinks'

export function Contact() {
  return (
    <Section id="contact" ariaLabel="Contact">
      <SectionHeading
        eyebrow="Contact"
        title="Travaillons ensemble"
        description="Vous avez un projet, une opportunité de stage ou souhaitez simplement échanger ? N’hésitez pas à me contacter."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-12 grid gap-6 lg:grid-cols-[1fr_0.75fr]"
      >
        <motion.div variants={fadeInUp}>
          <Card className="p-6 sm:p-8">
            <ContactForm />
          </Card>
        </motion.div>

        <motion.div variants={fadeInUp} className="flex flex-col gap-4">
          <Card className="flex items-start gap-4 p-6">
            <span
              aria-hidden
              className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-primary-soft"
            >
              <Briefcase size={20} />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-ink">
                Ouverte aux opportunités
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Stage, alternance, projet étudiant ou hackathon — je suis intéressée par les
                missions liées au développement, aux données et à l’IA.
              </p>
            </div>
          </Card>

          <Card className="flex items-start gap-4 p-6">
            <span
              aria-hidden
              className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-primary-soft"
            >
              <MapPin size={20} />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-ink">Localisation</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{site.location}</p>
            </div>
          </Card>

          <SocialLinks />
        </motion.div>
      </motion.div>
    </Section>
  )
}
