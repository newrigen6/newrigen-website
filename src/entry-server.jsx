import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { SiteContentProvider } from './content/SiteContent'
import { LangueProvider } from './i18n'

/**
 * Rendu d'une page en HTML, au moment du build.
 *
 * Seuls les textes par defaut sont rendus : les surcharges de l'admin arrivent
 * de la base apres le chargement, comme aujourd'hui. Un texte modifie dans
 * l'admin apparait donc tout de suite aux visiteurs, et dans Google au build
 * suivant.
 */
export function render(url) {
  return renderToString(
    <LangueProvider>
      <SiteContentProvider>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </SiteContentProvider>
    </LangueProvider>
  )
}

// Le registre des pages voyage avec le rendu : le script de prérendu, en
// Node pur, ne sait pas lire le JSX dont dépendent les listes de pages.
export { PAGES } from './seo/registre'
