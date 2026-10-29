import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { useSiteContent } from '../content/SiteContent'
import { useContenu } from './useContenu'
import { Acte, Oeil } from './composants/Acte'
import { Photo, FenetreSite } from './composants/Photos'
import { useTimelineMaitresse } from './useTimelineMaitresse'
import { revelerBlocs, composerTitre, leverLeJour } from './animations'
import { numerosDeContact } from './telephones'

/**
 * Met en italique ce qu'entourent des astérisques : « ne dépend *que* de vous ».
 *
 * Les textes vivent dans `contenu.js` et peuvent être réécrits depuis l'admin,
 * où l'on saisit une simple ligne de texte : une chaîne reste donc une chaîne,
 * et toute la mise en forme possible tient dans cette convention. Un astérisque
 * seul, ou une paire vide, se rend tel quel plutôt que de manger du texte.
 */
function avecItaliques(texte) {
  return String(texte).split(/(\*[^*]+\*)/g).map((bout, i) =>
    bout.length > 2 && bout.startsWith('*') && bout.endsWith('*')
      ? <em key={i}>{bout.slice(1, -1)}</em>
      : bout,
  )
}

/**
 * La page d'accueil — la création de sites internet.
 *
 * C'est l'offre principale depuis le 20.09.2026, et elle s'adresse à tous les
 * commerces, pas au seul bâtiment. Le logiciel de devis garde sa page ; il est
 * renvoyé d'ici en une ligne, sans disputer la place à l'offre qui vend.
 *
 * Le récit suit celui de la publicité : on vous cherche, on ne vous trouve
 * pas… puis ils vous appellent. Une même histoire à l'écran et en vidéo se
 * reconnaît ; deux histoires différentes se contredisent.
 *
 * Aucun témoignage, aucune « réalisation » inventée. Les images sont de deux
 * sortes et on ne les confond jamais : des photos d'ambiance générées, qui
 * illustrent les métiers sans prétendre montrer un client, et de vraies
 * captures de nos modèles, présentées comme des modèles.
 */

// Une photo par métier, retrouvée par le libellé : l'ordre et les intitulés se
// modifient depuis l'admin, une correspondance par position se décalerait.
const PHOTOS_METIERS = [
  [/coiff/i, 'coiffure', 'Un salon de coiffure, un fauteuil vide face au miroir'],
  [/restau|café/i, 'restaurant', 'Une assiette valaisanne et un verre de vin blanc sur une table en bois'],
  [/ongl/i, 'onglerie', 'Des mains gantées posent un vernis rose'],
  [/garage|carross/i, 'garage', 'Un atelier de garage, une voiture sur le pont élévateur'],
  [/bâtiment|batiment/i, 'batiment', 'Des mains posent un grand carreau de céramique au sol'],
  [/commerce|proximité/i, 'epicerie', 'Une épicerie de village, du pain et des caisses de pommes'],
]

// Les trois modèles montrés dans la section claire, dans l'ordre des textes.
const MODELES = [
  { nom: 'exemple-restaurant', adresse: 'votre-restaurant.ch', alt: 'Modèle Newrigen Web pour un restaurant : la carte de saison, avec les entrées et les plats' },
  { nom: 'exemple-onglerie', adresse: 'votre-onglerie.ch', alt: 'Modèle Newrigen Web pour une onglerie : présentation du salon et bouton de prise de rendez-vous' },
  { nom: 'exemple-garage', adresse: 'votre-garage.ch', alt: 'Modèle Newrigen Web pour un garage : services, appel et demande de devis' },
]
export default function AccueilSites() {
  const t = useContenu()
  const s = t.site
  const { contact } = useSiteContent()
  const { niveau, pret, ancre } = useTimelineMaitresse()

  const page = useRef(null)
  const titre = useRef(null)
  const voile = useRef(null)
  const devis = useRef(null)

  useEffect(() => {
    if (!pret || !page.current) return
    const { gsap, trigger: ScrollTrigger } = ancre.current
    if (!gsap || !ScrollTrigger) return

    const sobre = niveau === 'sobre'
    const defaire = [revelerBlocs(gsap, ScrollTrigger, page.current, { sobre })]
    if (!sobre) {
      defaire.push(composerTitre(gsap, titre.current))
      defaire.push(leverLeJour(gsap, ScrollTrigger, voile.current, devis.current))
    }
    ScrollTrigger.refresh()
    return () => defaire.forEach(f => f?.())
  }, [pret, niveau, ancre])

  // Deux numéros : celui de Tiago et celui de David, présentés à l'identique.
  // Aucun des deux n'est « le bon » — on appelle celui qu'on veut.
  const numeros = numerosDeContact(contact)
  const mailto = contact?.email ? `mailto:${contact.email}?subject=Site%20internet` : null

  return (
    <div ref={page}>
      {/* ── Héros ──────────────────────────────────────────────────────────
          Texte à gauche, cadre de navigateur à droite. Le téléphone d'abord :
          c'est sur un téléphone qu'on cherche un commerce, le soir. */}
      <Acte
        id="accueil"
        premier
        fond={
          // Une rue du Valais à l'heure bleue, sous un voile : sombre là où se
          // lit le titre, plus clair là où la rue respire. Le titre reste ce que
          // le navigateur peint en premier : il arrive avec le document.
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <Photo
              nom="heros" largeurs={[960, 1440, 1920]} tailles="100vw" alt="" prioritaire
              largeur={1920} hauteur={1086}
              className="absolute inset-0 w-full h-full object-cover object-[68%_center]" />
            <div className="absolute inset-0 bg-[rgb(5_7_10_/_0.55)] lg:bg-[linear-gradient(90deg,rgb(5_7_10_/_0.88)_0%,rgb(5_7_10_/_0.62)_36%,rgb(5_7_10_/_0.12)_70%,rgb(5_7_10_/_0)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(180deg,transparent,var(--nuit))]" />
          </div>
        }
      >
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <Oeil texte={s.oeil} />
            <h1 ref={titre} className="cine-h1 mt-6">
              {s.titre1}{' '}
              <br />
              <span className="text-white">{s.titre2}</span>
            </h1>
            <p className="cine-intro mt-7">{s.intro}</p>

            {/* Les deux numéros, à poids égal : celui qui appelle le soir veut
                une deuxième chance de tomber sur quelqu'un. */}
            {numeros.length > 0 && (
              <div className="mt-10">
                <p className="cine-oeil">{s.ctaContact}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {numeros.map(({ numero, href }) => (
                    <a key={numero} href={href} className="cine-bouton cine-bouton--plein">
                      {numero}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Un vrai modèle Newrigen Web, à la place de l'ancienne fausse carte
              « votre-entreprise.ch » : on vend l'apparence d'un site, on la
              montre. La légende dit que c'est un modèle, pas un client. */}
          <div className="relative mt-4 md:mt-0">
            <div className="cine-halo -top-24 -right-10 hidden md:block" aria-hidden="true" />
            <FenetreSite
              nom="exemple-restaurant" adresse="votre-restaurant.ch" immediat
              alt="Modèle Newrigen Web pour un restaurant : la carte de saison, avec les entrées et les plats"
              tailles="(min-width: 1024px) 520px, 92vw"
              className="relative lg:rotate-[1.5deg]" />
            <p className="mt-4 text-sm text-[var(--gris-clair)]">{s.heroExemple}</p>
          </div>
        </div>
      </Acte>

      {/* ── Le problème ────────────────────────────────────────────────────
          Trois situations, pas des statistiques : on ne cite aucun chiffre
          qu'on ne pourrait pas prouver. */}
      <section id="probleme" data-acte="probleme" className="relative py-16 md:py-32">
        <div className="cine-conteneur">
          {/* La scène que décrit le texte — quelqu'un cherche, le soir, sur son
              téléphone — montrée plutôt que seulement dite. */}
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-center" data-revele>
            <div>
              <Oeil texte={s.problemeOeil} />
              <h2 className="cine-h2 mt-6 whitespace-pre-line">{s.problemeTitre}</h2>
              <p className="cine-intro mt-6">{s.problemeIntro}</p>
            </div>
            <Photo
              nom="probleme" largeur={720} hauteur={900}
              alt="Le soir, une main tient un téléphone dans un salon éclairé par une lampe"
              tailles="(min-width: 1024px) 420px, 92vw"
              className="block w-full max-w-[420px] mx-auto aspect-[4/5] max-h-[440px] lg:max-h-none object-cover rounded-[1.5rem] border border-[var(--filet-fort)] shadow-[var(--ombre-haute)]" />
          </div>

          <dl className="mt-16 grid sm:grid-cols-3 border-t border-[var(--filet-fort)]">
            {s.problemePoints.map((p, i) => (
              <div
                key={p.titre}
                data-revele
                data-retard={i * 0.1}
                className={`pt-8 pb-2 sm:pr-8 ${i > 0 ? 'sm:pl-8 sm:border-l border-[var(--filet)] border-t sm:border-t-0 mt-6 sm:mt-0' : ''}`}
              >
                <dt className="cine-titre text-2xl md:text-3xl text-[var(--ambre)]">{p.titre}</dt>
                <dd className="mt-3 text-[var(--gris-clair)] leading-relaxed max-w-[32ch]">{p.texte}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Ce qu'on fait ──────────────────────────────────────────────────
          Liste numérotée, titre collant à gauche. */}
      <section className="relative py-16 md:py-32">
        <div className="cine-conteneur grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">
          <div data-revele className="lg:sticky lg:top-28 self-start">
            <Oeil texte={s.faitOeil} />
            <h2 className="cine-h2 mt-6 whitespace-pre-line">{s.faitTitre}</h2>
          </div>

          <ol className="divide-y divide-[var(--filet)] border-y border-[var(--filet)]">
            {s.points.map((p, i) => (
              <li key={p} className="flex gap-6 py-7" data-revele data-retard={i * 0.08}>
                <span className="cine-titre text-3xl text-[var(--turquoise)] cine-chiffres w-12 flex-shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-lg md:text-xl text-white leading-snug pt-1">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Pour qui ───────────────────────────────────────────────────────
          L'offre a été élargie à tous les commerces : il faut que chacun s'y
          reconnaisse, sinon un coiffeur pense que ce n'est pas pour lui. */}
      <Acte id="pour-qui">
        <div data-revele className="max-w-3xl">
          <Oeil texte={s.pourQuiOeil} />
          <h2 className="cine-h2 mt-6 whitespace-pre-line">{s.pourQuiTitre}</h2>
          <p className="cine-intro mt-6">{s.pourQuiIntro}</p>
        </div>

        {/* Un coiffeur doit se reconnaître d'un coup d'œil : une photo par
            métier. Ceux qui n'en ont pas restent en pastilles dessous. */}
        <ul className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {s.metiers
            .map(m => ({ m, photo: PHOTOS_METIERS.find(([motif]) => motif.test(m)) }))
            .filter(x => x.photo)
            .map(({ m, photo: [, nom, alt] }, i) => (
              <li
                key={m}
                data-revele
                data-retard={i * 0.05}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--filet)]"
              >
                <Photo
                  nom={nom} alt={alt} largeur={640} hauteur={800}
                  tailles="(min-width: 1024px) 360px, 46vw"
                  className="absolute inset-0 w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-[1.04]" />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,transparent,rgb(5_7_10_/_0.85))]" />
                <p className="absolute left-4 right-4 bottom-4 cine-titre text-lg md:text-xl text-white leading-tight">{m}</p>
              </li>
            ))}
        </ul>
        {s.metiers.some(m => !PHOTOS_METIERS.some(([motif]) => motif.test(m))) && (
          <ul className="mt-6 flex flex-wrap gap-3">
            {s.metiers.filter(m => !PHOTOS_METIERS.some(([motif]) => motif.test(m))).map(m => (
              <li key={m} className="rounded-full border border-[var(--filet-fort)] px-5 py-2.5 text-[var(--gris-clair)]">{m}</li>
            ))}
          </ul>
        )}
      </Acte>

      {/* ── Nos modèles ─────────────────────────────────────────────────────
          Section claire : elle casse la nuit, et les couleurs des modèles y
          ressortent. De vraies captures, présentées comme des modèles. */}
      <section id="modeles" className="relative bg-[#F4F7F9] text-[#0B1220] py-16 md:py-28">
        <div className="cine-conteneur">
          <div data-revele className="grid lg:grid-cols-2 gap-6 items-end">
            <div>
              <p className="cine-oeil !text-[#5A6B7A]">{s.exemplesOeil}</p>
              <span className="cine-filet mt-3 !bg-[#0F8F8F]" aria-hidden="true" />
              <h2 className="cine-h2 mt-6 !text-[#0B1220] whitespace-pre-line">{s.exemplesTitre}</h2>
            </div>
            <p className="cine-intro !text-[#4A5A68] lg:pb-2">{s.exemplesTexte}</p>
          </div>
          <ul className="mt-14 grid gap-10 md:gap-6 md:grid-cols-3">
            {MODELES.map((modele, i) => (
              <li key={modele.nom} data-revele data-retard={i * 0.08}>
                <FenetreSite nom={modele.nom} adresse={modele.adresse} alt={modele.alt} tailles="(min-width: 768px) 380px, 92vw" />
                {s.exemples?.[i] && (
                  <>
                    <h3 className="mt-5 cine-titre text-xl text-[#0B1220]">{s.exemples[i].titre}</h3>
                    <p className="mt-1.5 text-[#4A5A68] leading-relaxed">{s.exemples[i].texte}</p>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Les étapes ─────────────────────────────────────────────────── */}
      <Acte id="etapes">
        <div data-revele className="max-w-2xl">
          <Oeil texte={s.etapesOeil} />
          <h2 className="cine-h2 mt-6 whitespace-pre-line">{s.etapesTitre}</h2>
        </div>

        {/* Cinq etapes : cinq colonnes sur grand ecran, sinon la cinquieme
            carte se retrouverait seule sur une deuxieme rangee. */}
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {s.etapes.map((e, i) => (
            <li key={e.titre} className="cine-carte cine-carte--vivante p-6" data-revele data-retard={i * 0.08}>
              <span className="text-xs font-bold tracking-[0.2em] text-[var(--turquoise)] cine-chiffres">
                ÉTAPE {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 cine-titre text-xl text-white">{e.titre}</h3>
              <p className="mt-2 text-sm text-[var(--gris-clair)] leading-relaxed">{e.texte}</p>
            </li>
          ))}
        </ol>
      </Acte>

      {/* ── Le logiciel, en passant ─────────────────────────────────────────
          Une seule ligne, et seulement pour ceux que ça concerne. */}
      <Acte id="logiciel">
        <div className="cine-carte p-8 md:p-10 flex flex-col lg:flex-row lg:items-center gap-8" data-revele>
          <div className="lg:flex-1">
            <p className="cine-oeil">{s.logicielOeil}</p>
            <h2 className="cine-titre text-2xl md:text-3xl text-white mt-3">{s.logicielTitre}</h2>
            <p className="mt-3 text-[var(--gris-clair)] leading-relaxed max-w-[60ch]">{s.logicielTexte}</p>
          </div>
          <Link to="/logiciel" className="cine-bouton cine-bouton--fantome flex-shrink-0">
            {s.logicielCta}
          </Link>
        </div>
      </Acte>

      {/* ── Le prix ─────────────────────────────────────────────────────────
          Il se discute : on le dit franchement plutôt que d'afficher un
          « dès X.– » qui n'engagerait à rien et décevrait à la première visite. */}
      <div ref={voile} aria-hidden="true" className="fixed inset-0 -z-10 bg-[#F4F7F9] pointer-events-none opacity-0" />
      <section id="devis" ref={devis} className="mt-10 bg-[#F4F7F9] text-[#0B1220] py-16 md:py-32">
        <div className="cine-conteneur grid lg:grid-cols-2 gap-10 items-end">
          <div>
            <p className="cine-oeil !text-[#5A6B7A]">{s.prixOeil}</p>
            <span className="cine-filet mt-3 !bg-[#0F8F8F]" aria-hidden="true" />
            <h2 className="cine-h2 mt-6 !text-[#0B1220] whitespace-pre-line">{avecItaliques(s.prixTitre)}</h2>
            <p className="cine-intro mt-6 !text-[#4A5A68]">{s.prixTexte}</p>
          </div>

          <div className="rounded-[1.5rem] bg-[#0B1220] text-white p-8 md:p-10">
            <p className="cine-titre text-2xl">{s.contactTitre}</p>
            <p className="mt-2 text-[var(--gris-clair)]">{s.contactTexte}</p>
            <div className="mt-8 grid gap-3">
              {/* Les trois moyens de joindre, presentes a l'identique : aucun
                  n'est « le bon », on prend celui qui arrange. */}
              {numeros.map(({ numero, href }) => (
                <a key={numero} href={href} className="cine-bouton cine-bouton--fantome w-full">
                  {numero}
                </a>
              ))}
              {mailto && (
                <a href={mailto} className="cine-bouton cine-bouton--fantome w-full">{contact.email}</a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
