import { METIERS } from './metiers'
import { ARTICLES } from './blog'
import { OUTILS } from './PagesOutils'

/**
 * Toutes les pages publiques du site, avec leur titre et leur description.
 *
 * Une seule liste sert au prérendu (une page HTML écrite par adresse) et au plan
 * du site envoyé à Google : une page ajoutée ici existe aussitôt aux deux
 * endroits, une page retirée disparaît des deux. Deux listes tenues à la main
 * finissent toujours par diverger — et une page absente du plan du site met
 * des semaines de plus à être trouvée.
 *
 * `priorite` et `frequence` ne sont que des indications pour les moteurs.
 */
export const PAGES = [
  {
    chemin: '/',
    titre: 'Création de sites internet en Valais — Newrigen',
    description: 'Sites internet sur mesure pour les commerces et les indépendants du Valais : rapides sur téléphone, trouvables sur Google, modifiables par vous. Prix ferme annoncé avant de commencer, devis gratuit.',
    priorite: 1.0, frequence: 'weekly',
  },
  {
    chemin: '/logiciel',
    titre: 'Logiciel de devis et facturation pour artisans suisses — Newrigen',
    description: 'Devis sur le chantier, heures des employés, QR-facture suisse et marge en direct. Logiciel suisse pour les entreprises du bâtiment, dès 17.90 CHF/mois.',
    priorite: 0.9, frequence: 'weekly',
  },
  {
    chemin: '/tarifs',
    titre: 'Tarifs — logiciel de devis pour artisans — Newrigen',
    description: 'Les packs Newrigen, prix affichés : Solo, Standard et Premium. Un mois offert, sans engagement, résiliable chaque mois.',
    priorite: 0.8, frequence: 'monthly',
  },

  { chemin: '/logiciel/metiers', titre: 'Logiciel de devis par métier du bâtiment — Newrigen', description: 'Plombier, électricien, carreleur, peintre, charpentier, maçon : un logiciel de devis et de facturation pensé pour chaque métier du bâtiment en Suisse romande.', priorite: 0.8, frequence: 'monthly' },
  ...METIERS.map(m => ({ chemin: `/logiciel/${m.slug}`, titre: m.metaTitre, description: m.metaDescription, priorite: 0.8, frequence: 'monthly' })),

  { chemin: '/outils', titre: 'Outils gratuits pour artisans : taux horaire, TVA, marge — Newrigen', description: 'Calculateurs gratuits pour les artisans suisses : taux horaire, TVA à 8.1 %, marge et majoration, intérêts de retard. Sans inscription.', priorite: 0.7, frequence: 'monthly' },
  ...OUTILS.map(o => ({ chemin: `/outils/${o.slug}`, titre: o.metaTitre, description: o.description, priorite: 0.7, frequence: 'monthly' })),

  { chemin: '/blog', titre: 'Blog — gestion, devis et facturation pour artisans suisses — Newrigen', description: 'QR-facture, TVA, intérêts de retard, taux horaire, marge : des réponses précises aux questions de gestion des artisans du bâtiment en Suisse.', priorite: 0.6, frequence: 'weekly' },
  ...ARTICLES.map(a => ({ chemin: `/blog/${a.slug}`, titre: a.metaTitre, description: a.description, priorite: 0.6, frequence: 'yearly', modifie: a.date })),

  { chemin: '/mentions-legales', titre: 'Mentions légales — Newrigen', description: 'Éditeur du site Newrigen, Valais, Suisse.', priorite: 0.2, frequence: 'yearly' },
  { chemin: '/confidentialite', titre: 'Politique de confidentialité — Newrigen', description: 'Comment Newrigen traite vos données personnelles, conformément à la LPD suisse et au RGPD.', priorite: 0.2, frequence: 'yearly' },
  { chemin: '/cgv', titre: 'Conditions générales de vente — Newrigen', description: 'Conditions générales de vente des services Newrigen.', priorite: 0.2, frequence: 'yearly' },
]
