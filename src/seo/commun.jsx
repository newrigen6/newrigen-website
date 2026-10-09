import { Link } from 'react-router-dom'
import { Oeil } from '../cine/composants/Acte'

export const SITE = 'https://newrigen.ch'

/**
 * Données structurées pour Google (schema.org), dans le corps de la page.
 *
 * Elles ne changent rien à l'affichage ; elles disent à Google qu'une page est
 * un article, une foire aux questions ou un fil d'Ariane, ce qui lui permet de
 * les présenter mieux dans ses résultats. Le `<` est échappé pour que le texte
 * ne puisse jamais refermer la balise.
 */
export function DonneesStructurees({ donnees }) {
  const json = JSON.stringify(donnees).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

/** Fil d'Ariane : visible, et décrit à Google. */
export function FilAriane({ etapes }) {
  return (
    <>
      <nav aria-label="Fil d’Ariane" className="text-xs text-[var(--gris)]">
        <ol className="flex flex-wrap items-center gap-1.5">
          {etapes.map((e, i) => (
            <li key={e.chemin} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i < etapes.length - 1
                ? <Link to={e.chemin} className="hover:text-white transition-colors">{e.nom}</Link>
                : <span aria-current="page" className="text-[var(--gris-clair)]">{e.nom}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <DonneesStructurees donnees={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: etapes.map((e, i) => ({
          '@type': 'ListItem', position: i + 1, name: e.nom, item: SITE + e.chemin,
        })),
      }} />
    </>
  )
}

/** L'en-tête d'une page de contenu : fil d'Ariane, surtitre, titre, chapeau. */
export function EnTete({ etapes, oeil, titre, intro }) {
  return (
    <header className="pt-28 md:pt-36 pb-10 md:pb-14">
      <div className="cine-conteneur">
        <FilAriane etapes={etapes} />
        <div className="mt-8 max-w-3xl">
          {oeil && <Oeil texte={oeil} />}
          <h1 className="cine-h1 mt-6 !text-[clamp(2.1rem,1.4rem+3vw,3.9rem)]">{titre}</h1>
          {intro && <p className="cine-intro mt-6">{intro}</p>}
        </div>
      </div>
    </header>
  )
}

/** Une section de contenu, à la largeur de lecture. */
export function Bloc({ titre, children, large = false }) {
  return (
    <section className="py-10 md:py-14 border-t border-[var(--filet)]">
      <div className={`cine-conteneur ${large ? '' : 'max-w-3xl'}`}>
        {titre && <h2 className="cine-titre text-2xl md:text-3xl text-white mb-6">{titre}</h2>}
        {children}
      </div>
    </section>
  )
}

/** L'appel à l'essai, en bas de chaque page logiciel. */
export function AppelEssai({ titre = 'Essayez Newrigen sur votre prochain devis', texte = 'Un mois offert, sans engagement. Vos prix, vos clients et vos anciens devis repris dès le premier jour.' }) {
  return (
    <section className="py-16 md:py-20">
      <div className="cine-conteneur">
        <div className="cine-carte p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-8">
          <div className="md:flex-1">
            <h2 className="cine-titre text-2xl md:text-3xl text-white">{titre}</h2>
            <p className="mt-3 text-[var(--gris-clair)] leading-relaxed max-w-[60ch]">{texte}</p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link to="/tarifs" className="cine-bouton cine-bouton--plein">Voir les tarifs</Link>
            <Link to="/logiciel" className="cine-bouton cine-bouton--fantome">Découvrir le logiciel</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Questions fréquentes : en clair pour le lecteur, en FAQPage pour Google. */
export function Faq({ questions }) {
  if (!questions?.length) return null
  return (
    <>
      <dl className="divide-y divide-[var(--filet)] border-y border-[var(--filet)]">
        {questions.map(({ q, r }) => (
          <div key={q} className="py-6">
            <dt className="text-lg text-white font-semibold">{q}</dt>
            <dd className="mt-2 text-[var(--gris-clair)] leading-relaxed">{r}</dd>
          </div>
        ))}
      </dl>
      <DonneesStructurees donnees={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: questions.map(({ q, r }) => ({
          '@type': 'Question', name: q,
          acceptedAnswer: { '@type': 'Answer', text: r },
        })),
      }} />
    </>
  )
}
