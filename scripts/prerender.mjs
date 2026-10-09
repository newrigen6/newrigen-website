/**
 * Prérendu : une page HTML complète par adresse, au moment du build.
 *
 * Le site est une application React. Sans prérendu, chaque adresse renvoyait le
 * même fichier de 4 Ko sans une phrase : Google devait exécuter tout le site
 * pour lire quoi que ce soit, et ne voyait rien de plus que la fenêtre de
 * consentement. Ici, chaque page part avec son texte, son titre, sa
 * description et son adresse canonique ; React reprend la main au chargement.
 *
 * Lancé par `npm run build`, après le build client et le build serveur.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const RACINE = process.cwd()
const DIST = join(RACINE, 'dist')
const SITE = 'https://newrigen.ch'

const { render, PAGES } = await import(pathToFileURL(join(RACINE, 'dist-ssr/entry-server.js')).href)
const gabarit = readFileSync(join(DIST, 'index.html'), 'utf8')

const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const texte = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function remplacer(html, motif, valeur, nom) {
  if (!motif.test(html)) throw new Error(`Balise introuvable dans index.html : ${nom}`)
  return html.replace(motif, valeur)
}

let ecrites = 0
for (const page of PAGES) {
  const url = SITE + (page.chemin === '/' ? '/' : page.chemin)
  let html = gabarit

  html = remplacer(html, /<title>[^<]*<\/title>/, `<title>${texte(page.titre)}</title>`, 'title')
  html = remplacer(html, /<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${attr(page.description)}" />`, 'description')
  html = remplacer(html, /<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${attr(url)}" />`, 'canonical')
  html = remplacer(html, /<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${attr(page.titre)}" />`, 'og:title')
  html = remplacer(html, /<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${attr(page.description)}" />`, 'og:description')
  html = remplacer(html, /<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${attr(url)}" />`, 'og:url')
  html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${attr(page.titre)}" />`)
  html = html.replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${attr(page.description)}" />`)

  // Les versions linguistiques ne concernent que l'accueil : sur les autres
  // pages, elles pointeraient vers une autre adresse que la page elle-même.
  if (page.chemin !== '/') html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/>/g, '')

  html = remplacer(html, /<div id="root"><\/div>/, `<div id="root">${render(page.chemin)}</div>`, 'root')

  // « /logiciel » → dist/logiciel.html, servi à l'adresse propre par
  // `cleanUrls` (vercel.json). L'accueil reste dist/index.html.
  const fichier = page.chemin === '/' ? join(DIST, 'index.html') : join(DIST, `${page.chemin}.html`)
  mkdirSync(dirname(fichier), { recursive: true })
  writeFileSync(fichier, html)
  ecrites++
}

// ── Plan du site, tiré de la même liste ──────────────────────────────────────
const aujourdhui = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(p => `  <url>
    <loc>${SITE}${p.chemin === '/' ? '/' : p.chemin}</loc>
    <lastmod>${p.modifie || aujourdhui}</lastmod>
    <changefreq>${p.frequence}</changefreq>
    <priority>${p.priorite.toFixed(1)}</priority>
  </url>`).join('\n')}
</urlset>
`
writeFileSync(join(DIST, 'sitemap.xml'), sitemap)

rmSync(join(RACINE, 'dist-ssr'), { recursive: true, force: true })
console.log(`Prérendu : ${ecrites} pages écrites, plan du site à jour.`)
