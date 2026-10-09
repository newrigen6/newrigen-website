/**
 * Les calculs des outils gratuits, sans interface.
 *
 * Séparés des écrans pour être vérifiés par des essais : un calculateur publié
 * qui se trompe d'un franc détruit en une capture d'écran la confiance qu'il
 * devait gagner.
 */

export const TAUX_TVA = [
  { valeur: 8.1, libelle: 'Taux normal — 8.1 %' },
  { valeur: 2.6, libelle: 'Taux réduit — 2.6 %' },
  { valeur: 3.8, libelle: 'Hébergement — 3.8 %' },
]

const r2 = (v) => Math.round((Number(v) || 0) * 100) / 100
const num = (v) => {
  const n = typeof v === 'number' ? v : parseFloat(String(v ?? '').replace(/'/g, '').replace(',', '.'))
  return Number.isFinite(n) ? n : 0
}

/** Montant suisse : 1'430.90 */
export function chf(n) {
  const v = r2(n)
  const [i, d] = Math.abs(v).toFixed(2).split('.')
  return `${v < 0 ? '−' : ''}${i.replace(/\B(?=(\d{3})+(?!\d))/g, '’')}.${d}`
}

/**
 * Taux horaire de vente.
 *
 * Le coût de revient d'une heure, c'est tout ce que coûte l'employé dans
 * l'année, divisé par les heures qu'on peut réellement facturer — pas par les
 * heures de présence. Le prix de vente ajoute ensuite une marge calculée SUR LE
 * PRIX DE VENTE : 15 % de marge, c'est 15 centimes gardés sur chaque franc
 * encaissé, donc un coût divisé par 0.85, et non multiplié par 1.15.
 */
export function tauxHoraire({ salaireAnnuel, chargesPct, fraisGeneraux, heuresFacturables, margePct }) {
  const salaire = num(salaireAnnuel)
  const charges = num(chargesPct)
  const frais = num(fraisGeneraux)
  const heures = num(heuresFacturables)
  const marge = Math.min(num(margePct), 95)

  const coutAnnuel = salaire * (1 + charges / 100) + frais
  if (heures <= 0) return { coutAnnuel: r2(coutAnnuel), coutHoraire: 0, tauxHT: 0, tauxTTC: 0 }

  const coutHoraire = coutAnnuel / heures
  const tauxHT = coutHoraire / (1 - marge / 100)
  return {
    coutAnnuel : r2(coutAnnuel),
    coutHoraire: r2(coutHoraire),
    tauxHT     : r2(tauxHT),
    tauxTTC    : r2(tauxHT * 1.081),
  }
}

/** Hors taxe ↔ toutes taxes comprises. */
export function tva({ montant, taux, sens }) {
  const m = num(montant)
  const t = num(taux) / 100
  if (sens === 'ttc-vers-ht') {
    const ht = m / (1 + t)
    return { ht: r2(ht), tva: r2(m - ht), ttc: r2(m) }
  }
  return { ht: r2(m), tva: r2(m * t), ttc: r2(m * (1 + t)) }
}

/**
 * Marge et majoration.
 *
 * Les deux se confondent et coûtent cher : acheter 100 et vendre 130, c'est
 * une majoration de 30 %, mais une marge de 23 % seulement — la marge se
 * rapporte au prix de vente.
 */
export function margeDepuisPrix({ achat, vente }) {
  const a = num(achat)
  const v = num(vente)
  const gain = v - a
  return {
    gain       : r2(gain),
    margePct   : v > 0 ? r2(gain / v * 100) : 0,
    majorationPct: a > 0 ? r2(gain / a * 100) : 0,
  }
}

export function prixDepuisMarge({ achat, margePct }) {
  const a = num(achat)
  const m = Math.min(num(margePct), 95)
  const vente = a / (1 - m / 100)
  return {
    vente        : r2(vente),
    gain         : r2(vente - a),
    majorationPct: a > 0 ? r2((vente - a) / a * 100) : 0,
  }
}

/**
 * Intérêts moratoires (art. 104 CO) : 5 % l'an par défaut, dès la demeure.
 * Calcul au jour près, sur une base de 365 jours.
 */
export function interetsDeRetard({ montant, depuis, jusqua, tauxPct = 5 }) {
  const m = num(montant)
  const t = num(tauxPct)
  const d1 = new Date(depuis)
  const d2 = new Date(jusqua)
  if (isNaN(d1) || isNaN(d2) || d2 <= d1) return { jours: 0, interets: 0, total: r2(m) }
  const jours = Math.round((d2 - d1) / 86400000)
  const interets = m * (t / 100) * jours / 365
  return { jours, interets: r2(interets), total: r2(m + interets) }
}
