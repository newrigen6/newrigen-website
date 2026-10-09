// Essais des calculateurs publiés : node src/seo/calculs.essais.mjs
import { tauxHoraire, tva, margeDepuisPrix, prixDepuisMarge, interetsDeRetard, chf } from './calculs.js'

let ok = 0, ko = 0
const egal = (nom, obtenu, attendu) => {
  if (Object.is(obtenu, attendu) || obtenu === attendu) { ok++; return }
  ko++; console.log('ÉCHEC', nom, '— obtenu', obtenu, 'attendu', attendu)
}

// Taux horaire : 60'000 + 15 % + 15'000 = 84'000 / 1'500 h = 56.00 ; / 0.85 = 65.88
const th = tauxHoraire({ salaireAnnuel: 60000, chargesPct: 15, fraisGeneraux: 15000, heuresFacturables: 1500, margePct: 15 })
egal('cout annuel', th.coutAnnuel, 84000)
egal('cout horaire', th.coutHoraire, 56)
egal('taux HT', th.tauxHT, 65.88)
egal('taux TTC', th.tauxTTC, 71.22)
egal('zero heures', tauxHoraire({ salaireAnnuel: 1, heuresFacturables: 0 }).tauxHT, 0)

// TVA
egal('ht→ttc', tva({ montant: 100, taux: 8.1, sens: 'ht-vers-ttc' }).ttc, 108.1)
egal('ttc→ht', tva({ montant: 108.1, taux: 8.1, sens: 'ttc-vers-ht' }).ht, 100)
egal('ttc→ht tva', tva({ montant: 108.1, taux: 8.1, sens: 'ttc-vers-ht' }).tva, 8.1)
egal('reduit', tva({ montant: 1000, taux: 2.6 }).tva, 26)

// Marge / majoration : achat 100, vente 130 → marge 23.08 %, majoration 30 %
const mp = margeDepuisPrix({ achat: 100, vente: 130 })
egal('marge %', mp.margePct, 23.08)
egal('majoration %', mp.majorationPct, 30)
const pm = prixDepuisMarge({ achat: 100, margePct: 25 })
egal('vente pour 25 %', pm.vente, 133.33)
egal('majoration pour 25 %', pm.majorationPct, 33.33)

// Intérêts : 10'000 à 5 % sur 73 jours = 100.00
const ir = interetsDeRetard({ montant: 10000, depuis: '2026-01-01', jusqua: '2026-03-15' })
egal('jours', ir.jours, 73)
egal('interets', ir.interets, 100)
egal('date inversee', interetsDeRetard({ montant: 1, depuis: '2026-02-01', jusqua: '2026-01-01' }).interets, 0)

// Format suisse
egal('chf', chf(1430.9), '1’430.90')
egal('chf negatif', chf(-12.5), '−12.50')

console.log(`${ok} réussis, ${ko} échoués`)
process.exit(ko ? 1 : 0)
