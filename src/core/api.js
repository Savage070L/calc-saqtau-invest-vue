/**
 * api.js — ЕДИНАЯ ТОЧКА ВХОДА В РАСЧЁТ, БЕЗ VUE И БЕЗ ПЕРЕВОДОВ.
 *
 * ⚠️⚠️ ЗАЧЕМ ЭТОТ ФАЙЛ СУЩЕСТВУЕТ. Расчёт нужен ДВУМ потребителям: этому
 * калькулятору на сайте и онлайн-заявлению (Java/Jmix), которое исполняет
 * ЭТОТ ЖЕ код через GraalJS. Пока расчёт жил внутри Vue-обвязки, второму
 * потребителю оставалась только копия — а правку тарифа тогда надо вносить
 * дважды. Исходник расчёта РОВНО ОДИН — этот репозиторий.
 *
 * ⚠️ ПОЭТОМУ ЗДЕСЬ НЕЛЬЗЯ: импортировать vue, обращаться к window/document,
 * звать переводы (useI18n) и что-либо форматировать для показа.
 * Сторож — tools/check-core-purity.mjs (`npm run check:core`).
 *
 * ⚠️ ОШИБКИ ОТДАЮТСЯ КОДАМИ: `{ code: 'minAge', params: {...} }`.
 *
 * Логика перенесена из useInsuranceCalc.js БЕЗ ИЗМЕНЕНИЙ по существу.
 * Совпадение чисел «до/после» проверено на сетке из 1200 случаев
 * (tools/calc-grid.mjs).
 */

import { ActuarialEngine } from './actuarial.js';
import { PolicyCalculator, setReferenceDate } from './calculator.js';
import { RidersCalculator } from './riders.js';
import { PRODUCT_CONFIG } from '../config/product.js';

// Группы рейдеров (radio в UI):
//   group1: { accidental_death }
//   group2: { disability_accident_lumpsum }
//   group3: набор чекбоксов с фикс. суммой
export const GROUP1 = ['accidental_death'];
export const GROUP2 = ['disability_accident_lumpsum'];
export const GROUP3 = ['trauma', 'hospitalization'];

export const ALLOWED_RIDERS = [...GROUP1, ...GROUP2, ...GROUP3];

const SA_LINKED_KEYS = ['accidental_death', 'disability_accident_lumpsum'];
const FIXED_SUM_KEYS = ['trauma', 'hospitalization'];

let _engine = null;
let _calculator = null;
let _ridersCalc = null;

function getEngine() {
  if (!_engine) {
    _engine = new ActuarialEngine(PRODUCT_CONFIG);
    _calculator = new PolicyCalculator(_engine, PRODUCT_CONFIG);
    _ridersCalc = new RidersCalculator(_engine, PRODUCT_CONFIG);
  }
  return { engine: _engine, calculator: _calculator, ridersCalc: _ridersCalc };
}

/** Настройки продукта — потребителю нужны для подписей и границ полей. */
export function getProductConfig() {
  return PRODUCT_CONFIG;
}

/**
 * ⚠️ Дата расчёта («сегодня») ставится на время ОДНОГО вызова и снимается
 * в finally. Без inputs.today берётся текущий день — как было. Дату передаёт
 * заявление, чтобы его тесты не зависели от дня прогона.
 */
function withReferenceDate(inputs, fn) {
  if (!inputs || !inputs.today) return fn();
  setReferenceDate(inputs.today);
  try {
    return fn();
  } finally {
    setReferenceDate(null);
  }
}

/**
 * Проверка входных данных ДО расчёта.
 * @returns {Array<{code: string, params?: object}>} пустой массив — всё в порядке
 */
export function validate(inputs) {
  return withReferenceDate(inputs, () => validateInner(inputs));
}

function validateInner(inputs) {
  const errors = [];
  const {
    dob,
    gender,
    term,
    frequency,
    mode,
    sumAssured,
    premium,
  } = inputs;
  const { minTerm, maxTerm, maxExitAge, minAge, allowedFrequencies } = PRODUCT_CONFIG;

  if (!dob) {
    errors.push({ code: 'dobRequired' });
  } else {
    const age = PolicyCalculator.calculateAge(dob);
    if (age < 0) {
      errors.push({ code: 'dobInvalid' });
    } else if (age < minAge) {
      errors.push({ code: 'minAge', params: { age, min: minAge } });
    } else if (age + minTerm > maxExitAge) {
      errors.push({ code: 'ageTooHigh', params: { age, maxAge: maxExitAge - minTerm, max: maxExitAge } });
    }
    const exitAge = age + (term || 0);
    if (term && exitAge > maxExitAge) {
      errors.push({ code: 'exitAgeExceeds', params: { exitAge, max: maxExitAge } });
    }
  }

  if (!gender || !['male', 'female'].includes(gender)) {
    errors.push({ code: 'genderRequired' });
  }

  if (!term || term < minTerm || term > maxTerm) {
    errors.push({ code: 'termRange', params: { min: minTerm, max: maxTerm } });
  }

  if (!frequency) {
    errors.push({ code: 'frequencyRequired' });
  } else if (allowedFrequencies && !allowedFrequencies.includes(frequency)) {
    // ⚠️ Полугодие/квартал/месяц сняты с продажи (01.12.2026). Код ошибки
    //    отдаётся и заявлению НСЖ — там тоже нельзя выбрать старую периодичность.
    errors.push({ code: 'frequencyNotAllowed', params: { frequency } });
  }

  if (mode === 'sa_to_premium') {
    if (!sumAssured || sumAssured <= 0) {
      errors.push({ code: 'sumAssuredRequired' });
    }
  } else if (!premium || premium <= 0) {
    errors.push({ code: 'premiumRequired' });
  }

  return errors;
}

/**
 * Полный расчёт полиса.
 * @returns {{ok: boolean, errors: Array<{code, params}>, result: object|null}}
 */
export function calculate(inputs) {
  return withReferenceDate(inputs, () => calculateInner(inputs));
}

function calculateInner(inputs) {
  const errors = validateInner(inputs);
  if (errors.length > 0) {
    return { ok: false, errors, result: null };
  }

  const { calculator, ridersCalc } = getEngine();
  const {
    dob, gender, term, frequency,
    mode = 'sa_to_premium',
    deathBenefitType = 'full_sum_assured',
    sumAssured,
    premium,
    _usdRate,
    usdRate: usdRateExplicit,
    riders: ridersSelection = {},
    kMult = 1.0,
    lAdd = 0.0,
  } = inputs;
  const usdRate = usdRateExplicit ?? _usdRate ?? PRODUCT_CONFIG.defaultUsdRate;

  const allowedRidersSelection = Object.fromEntries(
    Object.entries(ridersSelection).filter(([key]) => ALLOWED_RIDERS.includes(key))
  );

  const t = frequency === 'single' ? 1 : term;

  const saLinkedKeys = SA_LINKED_KEYS
    .filter((k) => allowedRidersSelection[k]?.enabled);

  const fixedRiders = FIXED_SUM_KEYS
    .filter((k) => allowedRidersSelection[k]?.enabled)
    .map((k) => [k, allowedRidersSelection[k].sum ?? 0])
    .filter(([, s]) => s > 0);

  let baseResult = calculator.fullCalculation({
    dob, gender, term, frequency,
    mode,
    deathBenefitType,
    sumAssured, premium,
    saLinkedKeys, fixedRiders,
    kMult, lAdd,
  }, ridersCalc);

  let finalResult = baseResult;
  if (mode === 'premium_to_sa' && (saLinkedKeys.length > 0 || fixedRiders.length > 0)) {
    finalResult = calculator.calculateSumAssuredWithRiders(
      dob, gender, term, frequency, premium,
      deathBenefitType, ridersCalc, saLinkedKeys, fixedRiders, kMult, lAdd,
    );
    const reserves = calculator.calculateReserves(
      dob, gender, term, frequency, finalResult.sumAssured,
      deathBenefitType, kMult, lAdd,
    );
    finalResult = { ...finalResult, reserves };
  }

  const finalRidersResult = ridersCalc.calculateAllRiders({
    n: term,
    frequency,
    sumAssured: finalResult.sumAssured,
    ridersSelection: allowedRidersSelection,
    kMult, lAdd,
  });

  const totalRiderPremium = ALLOWED_RIDERS.reduce((sum, key) => {
    const rider = finalRidersResult.riders[key];
    return sum + (rider?.riderPremium ?? 0);
  }, 0);

  const totalPremium = finalResult.grossPremium + totalRiderPremium;
  const maturityAmount = finalResult.sumAssured;

  // Минимальная годовая премия — 1 000 USD по курсу
  const minAnnualKzt = (PRODUCT_CONFIG.minAnnualPremiumUsd ?? 1000) * (usdRate || PRODUCT_CONFIG.defaultUsdRate);
  const annualPremiumKzt = Math.round(finalResult.annualPremium ?? 0);
  const minPremiumWarning = annualPremiumKzt > 0 && annualPremiumKzt < minAnnualKzt
    ? { minAnnualKzt: Math.round(minAnnualKzt), annualPremium: annualPremiumKzt, usdRate: usdRate || PRODUCT_CONFIG.defaultUsdRate }
    : null;

  // Конвертация в USD для отображения
  const usd = (kzt) => (usdRate > 0 ? Math.round((kzt / usdRate) * 100) / 100 : 0);

  // ─── Пост-валидация результата ───────────────────────────────────────
  //   1. СС по доп. покрытию не должна превышать СС по основному.
  //   2. До 18 лет (то есть по 17 включительно) СС по основному ≤ 5 000 000 ₸.
  const finalSA = finalResult.sumAssured;
  const postErrs = [];

  const hasRiderOverSA = Object.values(allowedRidersSelection).some(
    (r) => r?.enabled && typeof r.sum === 'number' && r.sum > finalSA,
  );
  if (hasRiderOverSA) postErrs.push({ code: 'riderSumExceedsSA' });

  const insuredAge = PolicyCalculator.calculateAge(dob);
  // ⚠️ ГРАНИЦА ВКЛЮЧАЮЩАЯ: предел действует ПО 17 ЛЕТ, с 18 его нет
  //    (уточнение пользователя, 2026-09-03).
  const CHILD_MIN_AGE = 7, CHILD_MAX_AGE = 17, CHILD_MAX_SA = 5_000_000;
  if (insuredAge >= CHILD_MIN_AGE && insuredAge <= CHILD_MAX_AGE && finalSA > CHILD_MAX_SA) {
    postErrs.push({
      code: 'childMaxSA',
      params: { age: insuredAge, min: CHILD_MIN_AGE, max: CHILD_MAX_AGE, sa: CHILD_MAX_SA },
    });
  }

  // Минимальная годовая премия — не менее $1000 по курсу (блокирующая ошибка).
  // ⚠️ minUsd отдаётся СЫРЫМ числом: подпись «$ 1 000» собирает потребитель.
  if (minPremiumWarning) {
    postErrs.push({
      code: 'minPremiumUsd',
      params: { minUsd: PRODUCT_CONFIG.minAnnualPremiumUsd ?? 1000 },
    });
  }

  if (postErrs.length > 0) {
    return { ok: false, errors: postErrs, result: null };
  }

  return {
    ok: true,
    errors: [],
    result: {
      ...finalResult,
      riders: finalRidersResult.riders,
      totalRiderPremium,
      totalPremium,
      maturityAmount,
      usdRate: usdRate || PRODUCT_CONFIG.defaultUsdRate,
      sumAssuredUsd:    usd(finalResult.sumAssured),
      annualPremiumUsd: usd(finalResult.annualPremium),
      grossPremiumUsd:  usd(finalResult.grossPremium),
      totalPremiumUsd:  usd(totalPremium),
      minPremiumWarning,
      calcDate: new Date().toISOString().slice(0, 10),
    },
  };
}

/**
 * Обёртка для GraalJS и любого другого не-JS потребителя: на входе и на выходе
 * СТРОКА JSON, чтобы не таскать через границу языков живые объекты.
 */
export function calculateJson(inputsJson) {
  let parsed;
  try {
    parsed = JSON.parse(inputsJson);
  } catch (e) {
    return JSON.stringify({ ok: false, errors: [{ code: 'badInput', params: { message: String(e && e.message) } }], result: null });
  }
  try {
    return JSON.stringify(calculate(parsed));
  } catch (e) {
    return JSON.stringify({ ok: false, errors: [{ code: 'internal', params: { message: String(e && e.message) } }], result: null });
  }
}
