import { Link, Navigate, useParams } from 'react-router-dom'
import { ARTICLES, articleParSlug } from './blog'
import { OUTILS } from './PagesOutils'
import { EnTete, Bloc, AppelEssai, DonneesStructurees, SITE } from './commun'
import { useTitre } from '../cine/useTitre'

const dateLongue = (iso) => new Date(iso).toLocaleDateString('fr-CH', { day: 'numeric', month: 'long', year: 'numeric' })

/** /blog */
export function BlogIndex() {
  useTitre(
    'Blog — gestion, devis et facturation pour artisans suisses — Newrigen',
    'QR-facture, TVA, intérêts de retard, taux horaire, marge : des réponses précises aux questions de gestion des artisans du bâtiment en Suisse.',
  )
  return (
    <>
      <EnTete
        etapes={[{ nom: 'Accueil', chemin: '/' }, { nom: 'Blog', chemin: '/blog' }]}
        oeil="Le blog"
        titre="La gestion d’une entreprise du bâtiment, sans détour"
        intro="Des réponses précises, avec leur base légale quand il y en a une : QR-facture, TVA, délais, taux horaire, marge."
      />
      <Bloc large>
        <ul className="grid gap-3 md:grid-cols-2">
          {ARTICLES.map(a => (
            <li key={a.slug}>
              <Link to={`/blog/${a.slug}`} className="cine-carte block p-6 h-full hover:border-[var(--filet-fort)] transition-colors">
                <p className="text-xs text-[var(--gris)]">{a.lecture} min de lecture</p>
                <p className="cine-titre text-xl text-white mt-2">{a.titre}</p>
                <p className="mt-2 text-sm text-[var(--gris-clair)] leading-relaxed">{a.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Bloc>
      <AppelEssai />
    </>
  )
}

/** /blog/:article */
export function ArticlePage() {
  const { article } = useParams()
  const a = articleParSlug(article)
  useTitre(a?.metaTitre, a?.description)
  if (!a) return <Navigate to="/blog" replace />

  const outil = a.outil ? OUTILS.find(o => o.slug === a.outil) : null
  const autres = ARTICLES.filter(x => x.slug !== a.slug).slice(0, 3)

  return (
    <>
      <EnTete
        etapes={[{ nom: 'Accueil', chemin: '/' }, { nom: 'Blog', chemin: '/blog' }, { nom: a.titre, chemin: `/blog/${a.slug}` }]}
        oeil={`${dateLongue(a.date)} · ${a.lecture} min de lecture`}
        titre={a.titre}
        intro={a.intro}
      />

      <article>
        {a.sections.map(s => (
          <Bloc key={s.h2} titre={s.h2}>
            {(s.p || []).map((p, i) => (
              <p key={i} className="text-[var(--gris-clair)] leading-relaxed text-[1.05rem] mt-4 first:mt-0">{p}</p>
            ))}
            {s.liste && (
              <ul className="mt-4 grid gap-2">
                {s.liste.map(li => (
                  <li key={li} className="flex gap-3 text-[var(--gris-clair)] leading-relaxed">
                    <span aria-hidden="true" className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--turquoise)] flex-shrink-0" />
                    {li}
                  </li>
                ))}
              </ul>
            )}
          </Bloc>
        ))}
      </article>

      {outil && (
        <Bloc>
          <div className="cine-carte p-6 md:p-8">
            <p className="cine-oeil">Outil gratuit</p>
            <p className="cine-titre text-xl text-white mt-3">{outil.nom}</p>
            <p className="mt-2 text-[var(--gris-clair)] leading-relaxed">{outil.description}</p>
            <Link to={`/outils/${outil.slug}`} className="cine-bouton cine-bouton--plein mt-5 inline-flex">Faire le calcul</Link>
          </div>
        </Bloc>
      )}

      <AppelEssai />

      <Bloc titre="À lire aussi" large>
        <ul className="grid gap-3 md:grid-cols-3">
          {autres.map(x => (
            <li key={x.slug}>
              <Link to={`/blog/${x.slug}`} className="cine-carte block p-5 h-full hover:border-[var(--filet-fort)] transition-colors">
                <p className="text-white font-semibold leading-snug">{x.titre}</p>
                <p className="mt-2 text-xs text-[var(--gris)]">{x.lecture} min de lecture</p>
              </Link>
            </li>
          ))}
        </ul>
      </Bloc>

      <DonneesStructurees donnees={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: a.titre,
        description: a.description,
        datePublished: a.date,
        dateModified: a.date,
        inLanguage: 'fr-CH',
        mainEntityOfPage: `${SITE}/blog/${a.slug}`,
        author: { '@type': 'Organization', name: 'Newrigen', url: SITE },
        publisher: { '@type': 'Organization', name: 'Newrigen', url: SITE },
      }} />
    </>
  )
}
