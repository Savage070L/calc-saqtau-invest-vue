/**
 * useInsuranceCalc — Vue 3 composable для расчёта полиса Saqtau Invest
 *
 * ⚠️⚠️ САМ РАСЧЁТ ЖИВЁТ НЕ ЗДЕСЬ, А В `../core/api.js` (2026-09-04).
 * Причина: тот же расчёт исполняет онлайн-заявление (Java/Jmix) через GraalJS,
 * а туда нельзя тащить ни vue, ни словари переводов. Здесь осталась ровно
 * ОБВЯЗКА ДЛЯ ЭКРАНА: реактивные ссылки, состояние загрузки и ПЕРЕВОД КОДОВ
 * ОШИБОК. Считать что-либо в этом файле НЕЛЬЗЯ — заявление этого кода
 * не увидит, и калькуляторы разъедутся.
 */

import { ref, computed } from 'vue';
import {
  calculate as coreCalculate,
  validate as coreValidate,
  GROUP1, GROUP2, GROUP3, ALLOWED_RIDERS,
} from '../core/api.js';
import { useI18n } from '../i18n/index.js';

export function formatMoney(value, currency = '') {
  if (value === null || value === undefined || isNaN(value)) return '—';
  const formatted = new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
  return currency ? `${formatted} ${currency}` : formatted;
}

/**
 * Код ошибки из ядра → текст на языке экрана.
 * ⚠️ Два кода несут значения, которые ядро отдаёт СЫРЫМИ: суммы форматируются
 *    здесь. Ядро про язык и формат не знает и знать не должно.
 * ⚠️ Между «$» и суммой НЕРАЗРЫВНЫЙ пробел U+00A0 — как в исходнике.
 */
function translateError(err, t) {
  const { code, params = {} } = err;
  if (code === 'minPremiumUsd') {
    return t('errors.minPremiumUsd', { min: `$ ${formatMoney(params.minUsd)}` });
  }
  if (code === 'childMaxSA') {
    return t('errors.childMaxSA', { ...params, sa: formatMoney(params.sa, '₸') });
  }
  return t(`errors.${code}`, params);
}

export function validateInputs(inputs) {
  const { t } = useI18n();
  return coreValidate(inputs).map((e) => translateError(e, t));
}

export function useInsuranceCalc() {
  const result = ref(null);
  const loading = ref(false);
  const error = ref(null);
  const errors = ref([]);

  const hasResult = computed(() => result.value !== null);
  const isValid = computed(() => errors.value.length === 0);

  function calculate(inputs) {
    const { t } = useI18n();
    loading.value = true;
    error.value = null;

    try {
      const out = coreCalculate(inputs);
      errors.value = out.errors.map((e) => translateError(e, t));
      if (!out.ok) {
        error.value = errors.value.join('; ');
        result.value = null;
        return;
      }
      result.value = out.result;
    } catch (e) {
      error.value = `Ошибка расчёта: ${e.message}`;
      result.value = null;
      console.error(e);
    } finally {
      loading.value = false;
    }
  }

  function reset() {
    result.value = null;
    error.value = null;
    errors.value = [];
    loading.value = false;
  }

  return {
    result,
    loading,
    error,
    errors,
    hasResult,
    isValid,
    calculate,
    reset,
    GROUP1,
    GROUP2,
    GROUP3,
    ALLOWED_RIDERS,
  };
}

export { GROUP1, GROUP2, GROUP3, ALLOWED_RIDERS };
