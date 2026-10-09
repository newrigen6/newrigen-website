import { Link, Navigate, useParams } from 'react-router-dom'
import { METIERS, metierParSlug } from './metiers'
import { EnTete, Bloc, AppelEssai, Faq } from './commun'
import { useTitre } from '../cine/useTitre'

/** /logiciel/metiers — la liste des métiers. */
export function MetiersIndex() {
  useTitre(
    'Logiciel de devis par métier du bâtiment — Newrigen',
    'Plombier, électricien, carreleur, peintre, charpentier, maçon : un logiciel de devis et de facturation pensé pour chaque métier du bâtiment en Suisse romande.',
  )
  return (
    <>
      <EnTete
        etapes={[{ nom: 'Accueil', chemin: '/' }, { nom: 'Logiciel', chemin: '/logiciel' }, { nom: 'Métiers', chemin: '/logiciel/metiers' }]}
        oeil="Logiciel de devis · par métier"
        titre="Un logiciel de devis pour chaque métier du bâtiment"
        intro="Un plombier ne chiffre pas comme un charpentier. Choisissez votre métier : ce que vous chiffrez, ce qui vous coûte du temps, et ce que Newrigen fait pour vous."
      />
      <Bloc large>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {METIERS.map(m => (
            <li key={m.slug}>
              <Link
                to={`/logiciel/${m.slug}`}
                className="cine-carte block p-6 h-full hover:border-[var(--filet-fort)] transition-colors"
              >
                <p className="cine-titre text-xl text-white">{m.nom}</p>
                <p className="mt-2 text-sm text-[var(--gris-clair)] leading-relaxed line-clamp-3">{m.metaDescription}</p>
                <p className="mt-4 text-sm text-[var(--turquoise)]">Voir la page →</p>
              </Link>
            </li>
          ))}
        </ul>
      </Bloc>
      <AppelEssai />
    </>
  )
}

/** /logiciel/:metier — une page par métier. */
export function MetierPage() {
  const { metier } = useParams()
  const m = metierParSlug(metier)
  useTitre(m?.metaTitre, m?.metaDescription)
  if (!m) return <Navigate to="/logiciel/metiers" replace />

  const autres = METIERS.filter(x => x.slug !== m.slug).slice(0, 6)

  return (
    <>
      <EnTete
        etapes={[
          { nom: 'Accueil', chemin: '/' },
          { nom: 'Logiciel', chemin: '/logiciel' },
          { nom: 'Métiers', chemin: '/logiciel/metiers' },
          { nom: m.nom, chemin: `/logiciel/${m.slug}` },
        ]}
        oeil={`Logiciel de devis · ${m.nom}`}
        titre={m.h1}
        intro={m.intro}
      />

      <Bloc titre={`Ce que chiffrent les ${m.pluriel}`}>
        <p className="text-[var(--gris-clair)] leading-relaxed mb-6">
          Des postes que vous connaissez par cœur, avec leur unité. Une fois dans votre catalogue,
          ils se posent dans le devis en tapant les premières lettres.
        </p>
        <div className="cine-carte overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-[0.18em] text-[var(--gris)] border-b border-[var(--filet-fort)]">
                <th className="px-5 py-3 font-normal">Désignation</th>
                <th className="px-5 py-3 font-normal text-right w-24">Unité</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--filet)]">
              {m.postes.map(([designation, unite]) => (
                <tr key={designation}>
                  <td className="px-5 py-3 text-white">{designation}</td>
                  <td className="px-5 py-3 text-right text-[var(--gris-clair)]">{unite}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Bloc>

      <Bloc titre="Ce qui vous coûte du temps">
        <div className="grid gap-6">
          {m.douleurs.map(d => (
            <div key={d.titre}>
              <h3 className="text-lg text-[var(--ambre)] font-semibold">{d.titre}</h3>
              <p className="mt-2 text-[var(--gris-clair)] leading-relaxed">{d.texte}</p>
            </div>
          ))}
        </div>
      </Bloc>

      <Bloc titre="Ce que fait Newrigen" large>
        <ul className="grid gap-4 sm:grid-cols-2">
          {m.atouts.map(a => (
            <li key={a.titre} className="cine-carte p-6">
              <h3 className="cine-titre text-lg text-white">{a.titre}</h3>
              <p className="mt-2 text-sm text-[var(--gris-clair)] leading-relaxed">{a.texte}</p>
            </li>
          ))}
        </ul>
      </Bloc>

      <Bloc titre="Questions fréquentes">
        <Faq questions={m.faq} />
      </Bloc>

      <AppelEssai titre={`Essayez Newrigen pour votre entreprise de ${m.nom.toLowerCase()}`} />

      <Bloc titre="Les autres métiers" large>
        <ul className="flex flex-wrap gap-2">
          {autres.map(x => (
            <li key={x.slug}>
              <Link to={`/logiciel/${x.slug}`} className="inline-block rounded-full border border-[var(--filet-fort)] px-4 py-2 text-sm text-[var(--gris-clair)] hover:text-white hover:border-white/40 transition-colors">
                {x.nom}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/logiciel/metiers" className="inline-block rounded-full px-4 py-2 text-sm text-[var(--turquoise)]">Tous les métiers →</Link>
          </li>
        </ul>
      </Bloc>
    </>
  )
}
