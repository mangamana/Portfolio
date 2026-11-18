/**
 * Configuration centrale du portfolio.
 *
 * ⚠️ À COMPLÉTER : les champs à `null` sont des emplacements volontairement vides.
 * L'interface s'adapte automatiquement — elle affiche « à venir » au lieu
 * d'inventer un lien. Renseigne-les et tout s'active.
 */

export interface SiteConfig {
  name: string
  role: string
  tagline: string
  badge: string
  intro: string
  personalNote: string
  /** Ville affichée dans le pied de page / contact. */
  location: string
  /** Ex. « contact@exemple.com » */
  email: string | null
  /** Ex. « https://github.com/mon-pseudo » */
  github: string | null
  /** Ex. « https://www.linkedin.com/in/mon-profil » */
  linkedin: string | null
  /** Dépose ton PDF dans `public/` puis mets ici « /cv-mangamana-pidenam.pdf ». */
  cvUrl: string | null
  /**
   * Endpoint de formulaire (Formspree, EmailJS proxy, Netlify Forms…).
   * Laisse `null` : le formulaire bascule alors sur un envoi `mailto:`.
   */
  contactEndpoint: string | null
}

export const site: SiteConfig = {
  name: 'MANGAMANA PIDÉNAM',
  role: 'Étudiante en Licence IA & Big Data',
  tagline: 'Étudiante en Intelligence Artificielle & Big Data',
  badge: 'IA & BIG DATA',
  intro:
    'Je conçois des solutions numériques qui combinent développement logiciel, données et intelligence artificielle pour répondre à des problèmes concrets.',
  personalNote:
    'Passionnée par la technologie et la création de solutions utiles, je transforme des idées en applications concrètes.',
  location: 'Lomé, Togo',

  email: 'mariempmd@gmail.com',
  github: 'https://github.com/mangamana',
  linkedin: 'https://www.linkedin.com/in/pid%C3%A9nam-marie-mangamana-2092b0358/',
  cvUrl: '/cv-mangamana-pidenam.pdf',
  contactEndpoint: null,
}

export const seo = {
  title: 'MANGAMANA PIDÉNAM | IA & Big Data',
  description:
    "Portfolio de MANGAMANA PIDÉNAM, étudiante en Intelligence Artificielle et Big Data, passionnée par le développement logiciel, les données et l'intelligence artificielle.",
} as const
