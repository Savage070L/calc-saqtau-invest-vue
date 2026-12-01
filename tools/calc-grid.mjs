/**
 * Слепок расчёта на сетке случаев — для сверки «до/после» при любой правке.
 * ⚠️ Дата расчёта ЗАФИКСИРОВАНА, курс гоняется в двух вариантах.
 *
 *   node tools/calc-grid.mjs > /tmp/before.json
 *   …правка…
 *   node tools/calc-grid.mjs > /tmp/after.json && diff /tmp/before.json /tmp/after.json
 */
import { calculate } from '../src/core/api.js';

const TODAY = '2026-07-09';
const DOBS = ['1995-01-15','1994-03-02','1986-04-10','1975-06-30','2012-05-05','1965-01-01'];
const TERMS = [3, 5, 10, 15, 20];
const FREQS = ['single','annual','semiannual','quarterly','monthly'];
const SETS = [{},
  { accidental_death: { enabled: true } },
  { disability_accident_lumpsum: { enabled: true } },
  { accidental_death: { enabled: true }, trauma: { enabled: true, sum: 1_000_000 },
    hospitalization: { enabled: true, sum: 500_000 } },
  { trauma: { enabled: true, sum: 2_000_000 } }];

const out = [];
for (const usdRate of [undefined, 455.40]) {
  let i = 0;
  for (const dob of DOBS) for (const gender of ['male','female']) for (const term of TERMS)
    for (const frequency of FREQS) for (const mode of ['sa_to_premium','premium_to_sa']) {
      const riders = SETS[i % SETS.length]; i++;
      const r = calculate({
        today: TODAY, usdRate, dob, gender, term, frequency, mode,
        deathBenefitType: i % 3 === 0 ? 'full_sum_assured' : 'premiums_paid',
        sumAssured: mode === 'sa_to_premium' ? 5_000_000 : 0,
        premium: mode === 'premium_to_sa' ? (frequency === 'single' ? 3_000_000 : 60_000) : 0,
        riders,
      });
      out.push({ usdRate: usdRate ?? null, id: i, errors: r.errors.map((e) => e.code),
        res: r.result && {
          age: r.result.age, sumAssured: r.result.sumAssured,
          grossPremium: r.result.grossPremium, totalPremium: r.result.totalPremium,
          totalRiderPremium: r.result.totalRiderPremium, BP_rate: r.result.BP_rate,
          usdRateOut: r.result.usdRate, sumAssuredUsd: r.result.sumAssuredUsd,
          reserves: (r.result.reserves || []).map((x) => [x.year, x.reserve, x.surrender, x.reducedSA]),
          riders: Object.fromEntries(Object.entries(r.result.riders || {}).map(([k, v]) => [k, v && v.riderPremium])),
        } });
    }
}
console.log(JSON.stringify(out, null, 1));
