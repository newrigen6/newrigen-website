/**
 * Les images du site.
 *
 * Le site était entièrement sans image : du texte et des cartes sur fond nuit,
 * pour une agence qui vend justement l'apparence d'un commerce. Deux sortes
 * d'images y entrent, et on ne les confond jamais :
 *
 * - des photos d'ambiance générées (métiers, rue du Valais) : elles illustrent,
 *   elles ne prétendent montrer aucun client ;
 * - de vraies captures des modèles Newrigen Web : elles montrent ce qu'on livre,
 *   et sont présentées comme des modèles, pas comme des réalisations.
 *
 * Chaque image existe en AVIF (léger) et en JPEG (secours), dans `public/photos/`
 * — exportées par sharp, voir le message du commit qui les a ajoutées.
 */

/**
 * Une photo, en AVIF avec un JPEG de secours.
 * `largeurs` : tailles disponibles (fichiers `nom-<largeur>`), ou rien pour un
 * fichier unique `nom`. `tailles` : l'attribut sizes, pour que le téléphone ne
 * télécharge pas la version d'ordinateur.
 */
export function Photo({ nom, alt, largeurs = null, tailles, largeur, hauteur, prioritaire = false, immediat = false, className = '', style }) {
  const fichier = (w, ext) => `/photos/${nom}${w ? `-${w}` : ''}.${ext}`
  const srcSet = (ext) => largeurs ? largeurs.map(w => `${fichier(w, ext)} ${w}w`).join(', ') : fichier(null, ext)
  const repli = largeurs ? fichier(largeurs[largeurs.length - 1], 'jpg') : fichier(null, 'jpg')
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={tailles} />
      <img
        src={repli}
        srcSet={largeurs ? srcSet('jpg') : undefined}
        sizes={tailles}
        alt={alt}
        width={largeur}
        height={hauteur}
        // La photo du haut se charge tout de suite, mais le titre reste ce que
        // le navigateur peint en premier ; les autres attendent d'être proches.
        loading={prioritaire || immediat ? 'eager' : 'lazy'}
        // En minuscules : React 18 ne connaît pas encore `fetchPriority` et
        // transmet tel quel un attribut écrit ainsi.
        fetchpriority={prioritaire ? 'high' : 'auto'}
        decoding="async"
        className={className}
        style={style}
      />
    </picture>
  )
}

/**
 * Une vraie capture d'un modèle Newrigen Web, dans une fenêtre de navigateur.
 * L'adresse affichée est un exemple générique, jamais celle d'un vrai commerce.
 */
export function FenetreSite({ nom, adresse, alt, className = '', tailles = '(min-width: 1024px) 560px, 92vw', immediat = false }) {
  return (
    <figure className={`rounded-2xl overflow-hidden border border-[var(--filet-fort)] bg-[var(--nuit)] shadow-[var(--ombre-haute)] ${className}`}>
      <div aria-hidden="true" className="flex items-center gap-2 px-4 py-3 border-b border-[var(--filet)] bg-[var(--ardoise)]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 flex-1 rounded-md bg-[var(--nuit)] px-3 py-1 text-[0.72rem] text-[var(--gris)] truncate">
          {adresse}
        </span>
      </div>
      <Photo nom={nom} alt={alt} tailles={tailles} largeur={1200} hauteur={750} immediat={immediat} className="block w-full h-auto" />
    </figure>
  )
}
