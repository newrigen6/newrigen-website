import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { EnTete, Bloc, AppelEssai } from './commun'
import { useTitre } from '../cine/useTitre'
import { ARTICLES } from './blog'
import {
  TAUX_TVA, chf, tauxHoraire, tva, margeDepuisPrix, prixDepuisMarge, interetsDeRetard,
} from './calculs'

/**
 * Les outils gratuits.
 *
 * Des calculs qu'un artisan fait chaque semaine, ouverts à tous sans inscription.
 * Ils ramènent du monde, se partagent entre collègues, et chaque page renvoie
 * vers l'article qui explique la méthode. Les valeurs de départ forment un
 * exemple complet : la page se lit, et se comprend, avant qu'on y touche.
 */

export const OUTILS = [
  {
    slug: 'taux-horaire',
    nom: 'Calculateur de taux horaire',
    court: 'Taux horaire',
    metaTitre: 'Calculateur de taux horaire pour artisan — gratuit — Newrigen',
    description: 'Du salaire au prix de vente de l’heure : charges sociales, frais généraux, heures réellement facturables et marge. Gratuit, sans inscription.',
    intro: 'Le salaire ne suffit pas à fixer un taux horaire. Entrez ce que coûte vraiment un employé et les heures qu’il facture : le calculateur donne le coût de revient de l’heure et le prix de vente.',
  },
  {
    slug: 'tva',
    nom: 'Calculateur de TVA suisse',
    court: 'TVA',
    metaTitre: 'Calculateur de TVA suisse 8.1 % — HT et TTC — Newrigen',
    description: 'Passez du hors taxe au TTC, et inversement, aux taux suisses de 8.1 %, 2.6 % et 3.8 %. Gratuit, sans inscription.',
    intro: 'Hors taxe vers TTC, ou TTC vers hors taxe, aux trois taux en vigueur en Suisse depuis le 1er janvier 2024.',
  },
  {
    slug: 'marge',
    nom: 'Calculateur de marge et de majoration',
    court: 'Marge',
    metaTitre: 'Calculateur de marge et de majoration — Newrigen',
    description: 'Calculez votre marge réelle sur un prix de vente, ou le prix à demander pour garder la marge voulue. La différence entre marge et majoration, chiffrée.',
    intro: 'Acheter 100 et revendre 130, c’est 30 % de majoration mais 23 % de marge. Calculez l’un et l’autre, dans les deux sens.',
  },
  {
    slug: 'interets-de-retard',
    nom: 'Calculateur d’intérêts de retard',
    court: 'Intérêts de retard',
    metaTitre: 'Calculateur d’intérêts de retard en Suisse (art. 104 CO) — Newrigen',
    description: 'Intérêts moratoires sur une facture impayée : 5 % l’an selon l’art. 104 CO, calculés au jour près. Gratuit, sans inscription.',
    intro: 'Le Code des obligations prévoit un intérêt de 5 % l’an dès que votre client est en demeure (art. 104 CO). Entrez le montant et les dates : le calcul se fait au jour près.',
  },
]

const outilParSlug = (slug) => OUTILS.find(o => o.slug === slug) || null

// ── Briques de formulaire ────────────────────────────────────────────────────

function Champ({ libelle, aide, suffixe, ...props }) {
  return (
    <label className="block">
      <span className="block text-sm text-white font-medium">{libelle}</span>
      {aide && <span className="block text-xs text-[var(--gris)] mt-0.5">{aide}</span>}
      <span className="mt-2 flex items-center rounded-xl border border-[var(--filet-fort)] bg-white/[0.03] focus-within:border-[var(--turquoise)] transition-colors">
        <input
          {...props}
          className="flex-1 min-w-0 bg-transparent px-4 py-3 text-white outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        {suffixe && <span className="pr-4 text-sm text-[var(--gris)]">{suffixe}</span>}
      </span>
    </label>
  )
}

function Bascule({ options, valeur, onChange }) {
  return (
    <div className="inline-flex rounded-full border border-[var(--filet-fort)] p-1">
      {options.map(o => (
        <button
          key={o.valeur} type="button" onClick={() => onChange(o.valeur)}
          className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
            valeur === o.valeur ? 'bg-[var(--turquoise)] text-[var(--nuit)] font-semibold' : 'text-[var(--gris-clair)] hover:text-white'
          }`}
        >
          {o.libelle}
        </button>
      ))}
    </div>
  )
}

function Resultat({ lignes }) {
  return (
    <dl className="cine-carte p-6 md:p-8 divide-y divide-[var(--filet)]" aria-live="polite">
      {lignes.map(([libelle, valeur, fort]) => (
        <div key={libelle} className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-6">
          <dt className={fort ? 'text-white font-semibold' : 'text-[var(--gris-clair)]'}>{libelle}</dt>
          <dd className={`cine-chiffres text-right ${fort ? 'text-2xl md:text-3xl text-[var(--turquoise)] font-bold' : 'text-white'}`}>{valeur}</dd>
        </div>
      ))}
    </dl>
  )
}

// ── Les calculateurs ─────────────────────────────────────────────────────────

function OutilTauxHoraire() {
  const [v, setV] = useState({ salaireAnnuel: 60000, chargesPct: 15, fraisGeneraux: 15000, heuresFacturables: 1500, margePct: 15 })
  const maj = (cle) => (e) => setV(p => ({ ...p, [cle]: e.target.value }))
  const r = tauxHoraire(v)
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
      <div className="grid gap-5">
        <Champ libelle="Salaire brut annuel" suffixe="CHF" type="number" inputMode="decimal" value={v.salaireAnnuel} onChange={maj('salaireAnnuel')} />
        <Champ libelle="Charges sociales patronales" aide="AVS, AC, LPP, LAA… souvent entre 12 et 18 %." suffixe="%" type="number" inputMode="decimal" value={v.chargesPct} onChange={maj('chargesPct')} />
        <Champ libelle="Frais généraux attribués à ce poste" aide="Véhicule, outillage, assurances, local, administration — pour une année." suffixe="CHF" type="number" inputMode="decimal" value={v.fraisGeneraux} onChange={maj('fraisGeneraux')} />
        <Champ libelle="Heures réellement facturables par an" aide="Pas les heures de présence : vacances, fériés, trajets et dépôt déduits." suffixe="h" type="number" inputMode="decimal" value={v.heuresFacturables} onChange={maj('heuresFacturables')} />
        <Champ libelle="Marge visée" aide="Sur le prix de vente." suffixe="%" type="number" inputMode="decimal" value={v.margePct} onChange={maj('margePct')} />
      </div>
      <Resultat lignes={[
        ['Coût annuel du poste', `${chf(r.coutAnnuel)} CHF`],
        ['Coût de revient de l’heure', `${chf(r.coutHoraire)} CHF`],
        ['Taux horaire de vente HT', `${chf(r.tauxHT)} CHF`, true],
        ['Taux horaire TTC (TVA 8.1 %)', `${chf(r.tauxTTC)} CHF`],
      ]} />
    </div>
  )
}

function OutilTva() {
  const [montant, setMontant] = useState(1000)
  const [taux, setTaux] = useState(8.1)
  const [sens, setSens] = useState('ht-vers-ttc')
  const r = tva({ montant, taux, sens })
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
      <div className="grid gap-5">
        <Bascule
          valeur={sens} onChange={setSens}
          options={[{ valeur: 'ht-vers-ttc', libelle: 'HT → TTC' }, { valeur: 'ttc-vers-ht', libelle: 'TTC → HT' }]}
        />
        <Champ libelle={sens === 'ht-vers-ttc' ? 'Montant hors taxe' : 'Montant TTC'} suffixe="CHF" type="number" inputMode="decimal" value={montant} onChange={e => setMontant(e.target.value)} />
        <div>
          <span className="block text-sm text-white font-medium mb-2">Taux</span>
          <div className="grid gap-2">
            {TAUX_TVA.map(t => (
              <label key={t.valeur} className="flex items-center gap-3 text-[var(--gris-clair)] cursor-pointer">
                <input type="radio" name="taux" checked={taux === t.valeur} onChange={() => setTaux(t.valeur)} className="accent-[#4DD9D9]" />
                {t.libelle}
              </label>
            ))}
          </div>
        </div>
      </div>
      <Resultat lignes={[
        ['Hors taxe', `${chf(r.ht)} CHF`, sens === 'ttc-vers-ht'],
        [`TVA ${taux} %`, `${chf(r.tva)} CHF`],
        ['Toutes taxes comprises', `${chf(r.ttc)} CHF`, sens === 'ht-vers-ttc'],
      ]} />
    </div>
  )
}

function OutilMarge() {
  const [mode, setMode] = useState('prix')
  const [achat, setAchat] = useState(100)
  const [vente, setVente] = useState(130)
  const [margePct, setMargePct] = useState(25)
  const depuisPrix = margeDepuisPrix({ achat, vente })
  const depuisMarge = prixDepuisMarge({ achat, margePct })
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
      <div className="grid gap-5">
        <Bascule
          valeur={mode} onChange={setMode}
          options={[{ valeur: 'prix', libelle: 'J’ai mon prix de vente' }, { valeur: 'marge', libelle: 'Je vise une marge' }]}
        />
        <Champ libelle="Prix d’achat (coût)" suffixe="CHF" type="number" inputMode="decimal" value={achat} onChange={e => setAchat(e.target.value)} />
        {mode === 'prix'
          ? <Champ libelle="Prix de vente" suffixe="CHF" type="number" inputMode="decimal" value={vente} onChange={e => setVente(e.target.value)} />
          : <Champ libelle="Marge visée" aide="Part du prix de vente que vous gardez." suffixe="%" type="number" inputMode="decimal" value={margePct} onChange={e => setMargePct(e.target.value)} />}
      </div>
      {mode === 'prix'
        ? <Resultat lignes={[
            ['Gain', `${chf(depuisPrix.gain)} CHF`],
            ['Marge (sur le prix de vente)', `${chf(depuisPrix.margePct)} %`, true],
            ['Majoration (sur le prix d’achat)', `${chf(depuisPrix.majorationPct)} %`],
          ]} />
        : <Resultat lignes={[
            ['Prix de vente à demander', `${chf(depuisMarge.vente)} CHF`, true],
            ['Gain', `${chf(depuisMarge.gain)} CHF`],
            ['Majoration correspondante', `${chf(depuisMarge.majorationPct)} %`],
          ]} />}
    </div>
  )
}

function OutilInterets() {
  const [montant, setMontant] = useState(10000)
  const [depuis, setDepuis] = useState('2026-01-01')
  const [jusqua, setJusqua] = useState('2026-03-15')
  const [taux, setTaux] = useState(5)
  const r = interetsDeRetard({ montant, depuis, jusqua, tauxPct: taux })
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
      <div className="grid gap-5">
        <Champ libelle="Montant impayé" suffixe="CHF" type="number" inputMode="decimal" value={montant} onChange={e => setMontant(e.target.value)} />
        <Champ libelle="Début de la demeure" aide="L’échéance convenue, ou la date du rappel." type="date" value={depuis} onChange={e => setDepuis(e.target.value)} />
        <Champ libelle="Date du paiement (ou d’aujourd’hui)" type="date" value={jusqua} onChange={e => setJusqua(e.target.value)} />
        <Champ libelle="Taux annuel" aide="5 % selon l’art. 104 CO, sauf taux supérieur convenu." suffixe="%" type="number" inputMode="decimal" value={taux} onChange={e => setTaux(e.target.value)} />
      </div>
      <Resultat lignes={[
        ['Jours de retard', String(r.jours)],
        ['Intérêts de retard', `${chf(r.interets)} CHF`, true],
        ['Total dû', `${chf(r.total)} CHF`],
      ]} />
    </div>
  )
}

const CALCULATEURS = {
  'taux-horaire': OutilTauxHoraire,
  tva: OutilTva,
  marge: OutilMarge,
  'interets-de-retard': OutilInterets,
}

// ── Pages ────────────────────────────────────────────────────────────────────

/** /outils */
export function OutilsIndex() {
  useTitre(
    'Outils gratuits pour artisans : taux horaire, TVA, marge — Newrigen',
    'Calculateurs gratuits pour les artisans suisses : taux horaire, TVA à 8.1 %, marge et majoration, intérêts de retard. Sans inscription.',
  )
  return (
    <>
      <EnTete
        etapes={[{ nom: 'Accueil', chemin: '/' }, { nom: 'Outils gratuits', chemin: '/outils' }]}
        oeil="Outils gratuits · sans inscription"
        titre="Les calculs de la semaine, faits juste"
        intro="Taux horaire, TVA, marge, intérêts de retard : quatre calculateurs gratuits pour les artisans suisses. Aucune inscription, rien à installer."
      />
      <Bloc large>
        <ul className="grid gap-3 sm:grid-cols-2">
          {OUTILS.map(o => (
            <li key={o.slug}>
              <Link to={`/outils/${o.slug}`} className="cine-carte block p-6 h-full hover:border-[var(--filet-fort)] transition-colors">
                <p className="cine-titre text-xl text-white">{o.nom}</p>
                <p className="mt-2 text-sm text-[var(--gris-clair)] leading-relaxed">{o.description}</p>
                <p className="mt-4 text-sm text-[var(--turquoise)]">Calculer →</p>
              </Link>
            </li>
          ))}
        </ul>
      </Bloc>
      <AppelEssai
        titre="Ces calculs, faits pour vous sur chaque devis"
        texte="Newrigen calcule la marge de vos devis pendant que vous les faites, et produit vos QR-factures avec la bonne TVA. Un mois offert, sans engagement."
      />
    </>
  )
}

/** /outils/:outil */
export function OutilPage() {
  const { outil } = useParams()
  const o = outilParSlug(outil)
  useTitre(o?.metaTitre, o?.description)
  if (!o) return <Navigate to="/outils" replace />

  const Calculateur = CALCULATEURS[o.slug]
  const article = ARTICLES.find(a => a.outil === o.slug)

  return (
    <>
      <EnTete
        etapes={[{ nom: 'Accueil', chemin: '/' }, { nom: 'Outils gratuits', chemin: '/outils' }, { nom: o.court, chemin: `/outils/${o.slug}` }]}
        oeil="Outil gratuit"
        titre={o.nom}
        intro={o.intro}
      />
      <Bloc large>
        <Calculateur />
      </Bloc>
      {article && (
        <Bloc titre="La méthode, expliquée">
          <p className="text-[var(--gris-clair)] leading-relaxed">{article.description}</p>
          <Link to={`/blog/${article.slug}`} className="inline-block mt-4 text-[var(--turquoise)]">
            Lire : {article.titre} →
          </Link>
        </Bloc>
      )}
      <Bloc titre="Les autres outils" large>
        <ul className="flex flex-wrap gap-2">
          {OUTILS.filter(x => x.slug !== o.slug).map(x => (
            <li key={x.slug}>
              <Link to={`/outils/${x.slug}`} className="inline-block rounded-full border border-[var(--filet-fort)] px-4 py-2 text-sm text-[var(--gris-clair)] hover:text-white hover:border-white/40 transition-colors">
                {x.nom}
              </Link>
            </li>
          ))}
        </ul>
      </Bloc>
      <AppelEssai
        titre="Ces calculs, faits pour vous sur chaque devis"
        texte="Newrigen calcule la marge de vos devis pendant que vous les faites, et produit vos QR-factures avec la bonne TVA. Un mois offert, sans engagement."
      />
    </>
  )
}
