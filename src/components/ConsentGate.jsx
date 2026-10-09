import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useT } from '../i18n'
import { demarrerPixel, arreterPixel } from '../lib/pixelMeta'

const STORAGE_KEY = 'newrigen-consent-v1'
// Les valeurs stockées : 'true' (accepté, comme avant), 'refuse'. Absente :
// pas encore de choix, le bandeau s'affiche.

/**
 * Le consentement, en bandeau au bas de l'écran.
 *
 * C'était un mur plein écran : le site ne s'affichait qu'après « Accepter », et
 * « Refuser » renvoyait le visiteur sur une page blanche. Google, qui n'accepte
 * jamais rien, n'indexait donc que la politique de confidentialité — le titre de
 * la page d'accueil, pour un moteur, c'était elle. Et chaque visiteur venu d'une
 * publicité voyait un texte juridique avant de voir l'offre.
 *
 * La loi ne demande pas de barrer l'accès. Elle demande que le suivi non
 * essentiel n'ait lieu qu'avec l'accord du visiteur. Le seul suivi de ce site
 * est le pixel Meta : il reste coupé tant que « Accepter » n'a pas été cliqué,
 * et un refus est retenu pour ne pas reposer la question à chaque page.
 * Vercel Analytics, lui, ne dépose aucun cookie et ne demande rien.
 */
export default function ConsentGate({ children }) {
  const t = useT()
  // null : pas encore lu ; 'aucun' : pas de choix ; 'oui' / 'non'.
  const [choix, setChoix] = useState(null)

  useEffect(() => {
    let val = null
    try { val = localStorage.getItem(STORAGE_KEY) } catch { /* stockage bloqué */ }
    if (val === 'true') { setChoix('oui'); demarrerPixel() }
    else if (val === 'refuse') setChoix('non')
    else setChoix('aucun')
  }, [])

  function accepter() {
    try { localStorage.setItem(STORAGE_KEY, 'true') } catch { /* stockage bloqué */ }
    setChoix('oui')
    demarrerPixel()
  }

  function refuser() {
    try { localStorage.setItem(STORAGE_KEY, 'refuse') } catch { /* stockage bloqué */ }
    setChoix('non')
    arreterPixel()
  }

  // Revenir sur sa décision : on efface le choix, le bandeau revient.
  function reouvrir() {
    try { localStorage.removeItem(STORAGE_KEY) } catch { /* stockage bloqué */ }
    arreterPixel()
    setChoix('aucun')
  }

  return (
    <>
      {children}

      {choix === 'aucun' && (
        <div
          role="region"
          aria-label={t('consent.titre')}
          className="fixed inset-x-0 bottom-0 z-[9999] p-3 sm:p-4 pointer-events-none"
        >
          <div className="pointer-events-auto mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#0B1220]/95 backdrop-blur shadow-2xl px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <p className="text-[13px] leading-relaxed text-slate-300 flex-1">
              {t('consent.bandeau')}{' '}
              <Link to="/confidentialite" className="underline underline-offset-2 text-slate-200 hover:text-white whitespace-nowrap">
                {t('consent.enSavoirPlus')}
              </Link>
            </p>
            <div className="flex gap-2 flex-shrink-0">
              <button
                type="button" onClick={refuser}
                className="px-4 py-2 rounded-full text-[13px] font-semibold text-slate-300 border border-white/15 hover:border-white/30 hover:text-white transition-colors"
              >
                {t('consent.refuser')}
              </button>
              <button
                type="button" onClick={accepter}
                className="px-4 py-2 rounded-full text-[13px] font-bold text-[#0B1220] bg-[#4DD9D9] hover:bg-[#6FE3E3] transition-colors"
              >
                {t('consent.accepter')}
              </button>
            </div>
          </div>
        </div>
      )}

      {(choix === 'oui' || choix === 'non') && (
        <button
          type="button" onClick={reouvrir}
          className="fixed bottom-4 left-4 z-50 text-xs text-slate-500 hover:text-slate-300 transition-colors underline"
        >
          {t('consent.lien')}
        </button>
      )}
    </>
  )
}
