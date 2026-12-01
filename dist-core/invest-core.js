var InvestCore = function(exports) {
  "use strict";
  const MORTALITY = {
    // q(x) мужчины, на 1000 живущих, возраст 0–100
    male: [
      0,
      // 0
      0,
      // 1
      0,
      // 2
      0,
      // 3
      0,
      // 4
      0,
      // 5
      0,
      // 6
      0,
      // 7
      0,
      // 8
      0,
      // 9
      0,
      // 10
      0,
      // 11
      0,
      // 12
      0,
      // 13
      0,
      // 14
      0,
      // 15
      1.39,
      // 16
      1.75,
      // 17
      1.84,
      // 18
      1.84,
      // 19
      1.85,
      // 20
      1.87,
      // 21
      1.88,
      // 22
      1.88,
      // 23
      1.89,
      // 24
      1.91,
      // 25
      1.92,
      // 26
      1.93,
      // 27
      1.93,
      // 28
      1.94,
      // 29
      1.96,
      // 30
      1.97,
      // 31
      1.97,
      // 32
      1.98,
      // 33
      2,
      // 34
      2.11,
      // 35
      2.27,
      // 36
      2.44,
      // 37
      2.66,
      // 38
      2.89,
      // 39
      3.14,
      // 40
      3.39,
      // 41
      3.66,
      // 42
      3.97,
      // 43
      4.3,
      // 44
      4.69,
      // 45
      5.14,
      // 46
      5.72,
      // 47
      6.34,
      // 48
      7.03,
      // 49
      7.74,
      // 50
      8.46,
      // 51
      9.21,
      // 52
      10,
      // 53
      10.88,
      // 54
      11.88,
      // 55
      13.03,
      // 56
      14.35,
      // 57
      15.81,
      // 58
      17.41,
      // 59
      19.07,
      // 60
      20.83,
      // 61
      22.72,
      // 62
      24.8,
      // 63
      27.14,
      // 64
      29.8,
      // 65
      32.82,
      // 66
      36.22,
      // 67
      40.05,
      // 68
      44.33,
      // 69
      49.11,
      // 70
      54.27,
      // 71
      59.97,
      // 72
      66.27,
      // 73
      73.23,
      // 74
      80.92,
      // 75
      89.42,
      // 76
      98.82,
      // 77
      109.2,
      // 78
      120.67,
      // 79
      133.35,
      // 80
      147.36,
      // 81
      162.84,
      // 82
      179.95,
      // 83
      198.86,
      // 84
      219.76,
      // 85
      242.85,
      // 86
      268.37,
      // 87
      296.57,
      // 88
      327.73,
      // 89
      362.17,
      // 90
      400.22,
      // 91
      442.27,
      // 92
      488.74,
      // 93
      540.09,
      // 94
      596.84,
      // 95
      659.55,
      // 96
      728.85,
      // 97
      805.43,
      // 98
      890.06,
      // 99
      983.58
      // 100
    ],
    // q(x) женщины, на 1000 живущих, возраст 0–100
    female: [
      0,
      // 0
      0,
      // 1
      0,
      // 2
      0,
      // 3
      0,
      // 4
      0,
      // 5
      0,
      // 6
      0,
      // 7
      0,
      // 8
      0,
      // 9
      0,
      // 10
      0,
      // 11
      0,
      // 12
      0,
      // 13
      0,
      // 14
      0,
      // 15
      1.06,
      // 16
      1.08,
      // 17
      0.98,
      // 18
      1.01,
      // 19
      1.02,
      // 20
      1.04,
      // 21
      1.06,
      // 22
      1.08,
      // 23
      1.1,
      // 24
      1.11,
      // 25
      1.13,
      // 26
      1.15,
      // 27
      1.17,
      // 28
      1.2,
      // 29
      1.24,
      // 30
      1.28,
      // 31
      1.33,
      // 32
      1.41,
      // 33
      1.48,
      // 34
      1.55,
      // 35
      1.66,
      // 36
      1.75,
      // 37
      1.85,
      // 38
      1.96,
      // 39
      2.06,
      // 40
      2.19,
      // 41
      2.34,
      // 42
      2.51,
      // 43
      2.7,
      // 44
      2.91,
      // 45
      3.14,
      // 46
      3.4,
      // 47
      3.68,
      // 48
      4,
      // 49
      4.33,
      // 50
      4.69,
      // 51
      5.06,
      // 52
      5.44,
      // 53
      5.86,
      // 54
      6.29,
      // 55
      6.8,
      // 56
      7.46,
      // 57
      8.21,
      // 58
      9.04,
      // 59
      9.93,
      // 60
      10.89,
      // 61
      11.9,
      // 62
      13.04,
      // 63
      14.32,
      // 64
      15.79,
      // 65
      17.5,
      // 66
      19.45,
      // 67
      21.76,
      // 68
      24.46,
      // 69
      27.66,
      // 70
      30.94,
      // 71
      34.61,
      // 72
      38.72,
      // 73
      43.32,
      // 74
      48.46,
      // 75
      54.21,
      // 76
      60.64,
      // 77
      67.84,
      // 78
      75.89,
      // 79
      84.9,
      // 80
      94.98,
      // 81
      106.25,
      // 82
      118.86,
      // 83
      132.97,
      // 84
      148.75,
      // 85
      166.4,
      // 86
      186.15,
      // 87
      208.24,
      // 88
      232.95,
      // 89
      260.6,
      // 90
      291.53,
      // 91
      326.13,
      // 92
      364.83,
      // 93
      408.13,
      // 94
      456.57,
      // 95
      510.76,
      // 96
      571.38,
      // 97
      639.19,
      // 98
      715.05,
      // 99
      799.91
      // 100
    ]
  };
  const PRODUCT_CONFIG = {
    // ─── Общие параметры продукта ─────────────────────────────────────────────
    productName: "Saqtau Invest",
    // Ограничения по возрасту и сроку
    maxAge: 100,
    // максимальный возраст в таблице смертности
    maxExitAge: 69,
    // максимальный возраст на конец договора (возраст + срок ≤ 69)
    minAge: 7,
    // минимальный возраст застрахованного
    minTerm: 3,
    // минимальный срок договора (лет)
    maxTerm: 20,
    // максимальный срок договора (лет)
    // ─── Актуарные параметры ──────────────────────────────────────────────────
    // Ставка доходности зависит от срока (как в Pro Life Gold)
    interestRateByTerm: {
      1: 0.011,
      2: 0.015,
      3: 0.0215,
      4: 0.0249,
      5: 0.0269,
      6: 0.0281,
      7: 0.0289,
      8: 0.0295,
      9: 0.0298,
      10: 0.03,
      11: 0.03,
      12: 0.03,
      13: 0.03,
      14: 0.03,
      15: 0.032,
      16: 0.032,
      17: 0.032,
      18: 0.032,
      19: 0.032,
      20: 0.035
    },
    defaultInterestRate: 0.035,
    // запасной вариант (вне диапазона)
    deathTiming: 2,
    // конец года
    l0: 1e6,
    // начальное число живущих
    // ─── Финансовые параметры ─────────────────────────────────────────────────
    surrenderPenalty: 0.01,
    // G8 — штраф при расторжении (1%)
    // ─── Минимальная премия (валютная) ───────────────────────────────────────
    // Минимальная годовая премия — 1 000 USD, проверяется по текущему курсу
    minAnnualPremiumUsd: 1e3,
    defaultUsdRate: 500,
    // запасной курс при отсутствии данных
    // ─── Допустимые периодичности взносов ────────────────────────────────────
    // ⚠️ С 01.12.2026 Saqtau Invest продаётся ТОЛЬКО с этими двумя вариантами.
    //    Список читают и форма (выпадашка), и ядро (api.validate) — заявление
    //    НСЖ получает ту же проверку через GraalJS. Коэффициенты ниже для
    //    полугода/квартала/месяца оставлены только ради формул, в продаже их нет.
    allowedFrequencies: ["annual", "single"],
    // ─── Коэффициенты периодичности взносов ──────────────────────────────────
    frequencyAdjustment: {
      annual: 1,
      semiannual: 0.51,
      quarterly: 0.2575,
      monthly: 0.0875
    },
    // ─── Таблица расходных коэффициентов (по сроку УПЛАТЫ t) ─────────────────
    // Источник — Параметры!J1:N13 (INDEX по MIN(t-2,13), т.е. по сроку уплаты t).
    // G2 = АВ 1-й год (J, ROUNDUP до 2 знаков), G3 = АВ 2-й год (K, ROUNDUP)
    // G4 = G5 = 0
    // G6 = «Расход от премий» (M-столбец)        — НЕ округляется
    // G7 = «Расход от страховой суммы» (N-столбец) — НЕ округляется
    // H4 = «АВ единовременно» (L-столбец). В Excel ячейка Параметры!H4 ПУСТАЯ,
    //      поэтому единовременная нагрузка фактически = 0 (см. _getExpenses).
    expenseTable: {
      3: { G2: 0.0596, G3: 0.01, G4: 0, G5: 0, G6: 0.01, G7: 0, H4: 0.021 },
      4: { G2: 0.0762, G3: 0.01, G4: 0, G5: 0, G6: 0.01, G7: 0, H4: 0.025 },
      5: { G2: 0.0927, G3: 0.01, G4: 0, G5: 0, G6: 0.01, G7: 0, H4: 0.027 },
      6: { G2: 0.1473, G3: 0.0717, G4: 0, G5: 0, G6: 0.02, G7: 3e-3, H4: 0.029 },
      7: { G2: 0.1694, G3: 0.0812, G4: 0, G5: 0, G6: 0.03, G7: 3e-3, H4: 0.03 },
      8: { G2: 0.1914, G3: 0.0906, G4: 0, G5: 0, G6: 0.03, G7: 3e-3, H4: 0.03 },
      9: { G2: 0.2134, G3: 0.1001, G4: 0, G5: 0, G6: 0.03, G7: 3e-3, H4: 0.03 },
      10: { G2: 0.2505, G3: 0.1245, G4: 0, G5: 0, G6: 0.04, G7: 3e-3, H4: 0.03 },
      11: { G2: 0.2725, G3: 0.134, G4: 0, G5: 0, G6: 0.04, G7: 3e-3, H4: 0.03 },
      12: { G2: 0.2946, G3: 0.1434, G4: 0, G5: 0, G6: 0.04, G7: 3e-3, H4: 0.03 },
      13: { G2: 0.3167, G3: 0.1528, G4: 0, G5: 0, G6: 0.04, G7: 3e-3, H4: 0.03 },
      14: { G2: 0.3387, G3: 0.1623, G4: 0, G5: 0, G6: 0.04, G7: 3e-3, H4: 0.03 },
      15: { G2: 0.3608, G3: 0.1717, G4: 0, G5: 0, G6: 0.04, G7: 3e-3, H4: 0.025 }
    },
    // ─── Тарифы дополнительных покрытий (райдеров) ───────────────────────────
    //
    // В Saqtau Invest всего 4 рейдера:
    //   group1 (radio, SA-linked):
    //       accidental_death — смерть от НС
    //   group2 (radio, SA-linked):
    //       disability_accident_lumpsum — инвалидность I–II гр. от НС, единоврем.
    //   group3 (checkbox, fixed-sum):
    //       trauma            — травмы от НС
    //       hospitalization   — госпитализация от НС
    //
    // Брутто-тариф = ROUND( tariff × (1 + expenses) / (1 − acquisition), 4 )
    riders: {
      accidental_death: {
        tariff: 2e-3,
        expenses: 0.25,
        acquisition: 0.4
      },
      disability_accident_lumpsum: {
        tariff: 7e-4,
        expenses: 0.25,
        acquisition: 0.4
      },
      trauma: {
        tariff: 6e-3,
        expenses: 0.05,
        acquisition: 0.25
      },
      hospitalization: {
        tariff: 15e-4,
        expenses: 0.05,
        acquisition: 0.25
      }
    }
  };
  function tailCumsum(arr) {
    const n = arr.length;
    const result = new Array(n).fill(0);
    result[n - 1] = arr[n - 1];
    for (let i = n - 2; i >= 0; i--) {
      result[i] = result[i + 1] + arr[i];
    }
    return result;
  }
  class CommutationTable {
    /**
     * @param {number[]} qxPer1000  — q(x) на 1000 живущих, массив [0..maxAge]
     * @param {number}   interestRate
     * @param {number}   deathTiming  — 1 (середина года) | 2 (конец года)
     * @param {number}   l0           — начальное число живущих
     * @param {number}   maxAge
     * @param {number}   kMult        — мультипликатор для корректировки таблицы
     * @param {number}   lAdd         — аддитивная поправка
     */
    constructor(qxPer1000, interestRate, deathTiming = 2, l0 = 1e6, maxAge = 100, kMult = 1, lAdd = 0) {
      this.interestRate = interestRate;
      this.v = 1 / (1 + interestRate);
      this.maxAge = maxAge;
      const n = maxAge + 1;
      const adjQx = new Array(n);
      for (let x = 0; x < n; x++) {
        adjQx[x] = (qxPer1000[x] * kMult + lAdd) / 1e3;
      }
      adjQx[maxAge] = 1;
      const lx = new Array(n).fill(0);
      lx[0] = l0;
      for (let x = 1; x < n; x++) {
        lx[x] = lx[x - 1] * (1 - adjQx[x - 1]);
      }
      const Dx = lx.map((l, x) => l * Math.pow(this.v, x));
      const Nx = tailCumsum(Dx);
      const Sx = tailCumsum(Nx);
      const Cx = new Array(n).fill(0);
      for (let x = 0; x < n - 1; x++) {
        const deaths = lx[x] - lx[x + 1];
        if (deathTiming === 2) {
          Cx[x] = deaths * Math.pow(this.v, x + 1);
        } else {
          Cx[x] = deaths * Math.pow(this.v, x + 1) * Math.sqrt(1 + interestRate);
        }
      }
      Cx[n - 1] = lx[n - 1] >= 1 ? 1 : 0;
      const Mx = tailCumsum(Cx);
      const Rx = tailCumsum(Mx);
      this._Dx = Dx;
      this._Nx = Nx;
      this._Sx = Sx;
      this._Cx = Cx;
      this._Mx = Mx;
      this._Rx = Rx;
    }
    _get(arr, age) {
      if (age < 0 || age > this.maxAge) return 0;
      return arr[age];
    }
    Dx(age) {
      return this._get(this._Dx, age);
    }
    Nx(age) {
      return this._get(this._Nx, age);
    }
    Sx(age) {
      return this._get(this._Sx, age);
    }
    Cx(age) {
      return this._get(this._Cx, age);
    }
    Mx(age) {
      return this._get(this._Mx, age);
    }
    Rx(age) {
      return this._get(this._Rx, age);
    }
  }
  class ActuarialEngine {
    /**
     * Актуарный движок: создаёт и кэширует коммутационные таблицы.
     * Таблицы строятся один раз для каждой комбинации (пол, ставка) и переиспользуются.
     */
    constructor(config = PRODUCT_CONFIG) {
      this.interestRateByTerm = config.interestRateByTerm ?? {};
      this.defaultInterestRate = config.defaultInterestRate ?? 0.035;
      this.deathTiming = config.deathTiming;
      this.maxAge = config.maxAge;
      this.l0 = config.l0;
      this._commTables = /* @__PURE__ */ new Map();
    }
    /**
     * Saqtau Invest: ставка доходности зависит от срока полиса.
     * Срок ограничивается диапазоном 1..20 лет.
     */
    getInterestRate(term = null) {
      if (term == null) return this.defaultInterestRate;
      const k = Math.min(Math.max(Math.round(term), 1), 20);
      return this.interestRateByTerm[k] ?? this.defaultInterestRate;
    }
    /**
     * Получить (или построить) коммутационную таблицу для заданных параметров.
     * @param {'male'|'female'} gender
     * @param {number} kMult — мультипликатор (по умолчанию 1.0)
     * @param {number} lAdd  — аддитивная поправка (по умолчанию 0.0)
     * @param {number} rate  — ставка доходности
     */
    getCommutationTable(gender, kMult = 1, lAdd = 0, rate = this.defaultInterestRate) {
      const key = `${gender}_${rate}_${kMult}_${lAdd}`;
      if (!this._commTables.has(key)) {
        const qx = gender === "male" ? MORTALITY.male : MORTALITY.female;
        this._commTables.set(key, new CommutationTable(
          qx,
          rate,
          this.deathTiming,
          this.l0,
          this.maxAge,
          kMult,
          lAdd
        ));
      }
      return this._commTables.get(key);
    }
  }
  function roundHalfUp(value, decimals = 0) {
    const factor = Math.pow(10, decimals);
    return Math.round((value + Number.EPSILON) * factor) / factor;
  }
  function roundUp(value, decimals = 0) {
    const factor = Math.pow(10, decimals);
    const scaled = Number((value * factor).toFixed(6));
    return Math.ceil(scaled) / factor;
  }
  function clampTermKey(n) {
    return Math.min(Math.max(Math.round(n), 3), 15);
  }
  let _referenceDate = null;
  function setReferenceDate(value) {
    _referenceDate = value ? new Date(value) : null;
  }
  function referenceDate() {
    return _referenceDate ? new Date(_referenceDate) : /* @__PURE__ */ new Date();
  }
  class PolicyCalculator {
    constructor(engine, config = PRODUCT_CONFIG) {
      this.engine = engine;
      this.config = config;
      this.expenseTable = config.expenseTable;
      this.freqAdj = config.frequencyAdjustment;
      this.surrenderPenalty = config.surrenderPenalty;
    }
    // ─── Утилиты ────────────────────────────────────────────────────────────────
    /** ⚠️ Дата берётся из referenceDate(), а не из `new Date()` напрямую —
     *  см. пояснение у setReferenceDate выше. По умолчанию это одно и то же. */
    static calculateAge(dob, ref = referenceDate()) {
      const [y, m, d] = dob.split("-").map(Number);
      let age = ref.getFullYear() - y;
      if (ref.getMonth() + 1 < m || ref.getMonth() + 1 === m && ref.getDate() < d) {
        age -= 1;
      }
      return age;
    }
    _freqFactor(frequency) {
      return frequency === "single" ? 1 : this.freqAdj[frequency] ?? 1;
    }
    /**
     * Saqtau Invest — расходные коэффициенты ТОЧНО как в Excel (Параметры G2..G7):
     *   G2 = ROUNDUP(J[min(t,15)], 2),  G3 = ROUNDUP(K[min(t,15)], 2)   — по сроку t
     *   G6 = M[min(t,15)],  G7 = N[min(t,15)]                            — по сроку t
     *   Все нагрузки берутся по СРОКУ УПЛАТЫ t (INDEX по MIN(t-2,13)).
     *   При t = 1 (единовременно): G2 = G3 = G6 = G7 = 0, а единовременная
     *   нагрузка H4 = Параметры!H4 = 0 (ячейка в книге пустая). Поэтому BP для
     *   единовременной уплаты считается без аквизиционной нагрузки — как в Excel.
     */
    _getExpenses(n, t) {
      const G8 = this.surrenderPenalty;
      if (t === 1) {
        return { G2: 0, G3: 0, G4: 0, G5: 0, G6: 0, G7: 0, G8, H4: 0 };
      }
      const et = this.expenseTable[clampTermKey(t)];
      return {
        G2: roundUp(et.G2, 2),
        G3: roundUp(et.G3, 2),
        G4: et.G4 ?? 0,
        G5: et.G5 ?? 0,
        G6: et.G6,
        // «Расход от премий»  — по сроку уплаты t
        G7: et.G7,
        // «Расход от страх. суммы» — по сроку уплаты t
        G8,
        H4: et.H4 ?? 0
      };
    }
    _getRate(term) {
      return this.engine.getInterestRate(term);
    }
    // ─── Актуарные значения ──────────────────────────────────────────────────────
    _actuarialValues(comm, x, n, t) {
      const Dx = comm.Dx(x);
      const Dxn = comm.Dx(x + n);
      const Dx1 = comm.Dx(x + 1);
      const Dx2 = comm.Dx(x + 2);
      const Dx3 = comm.Dx(x + 3);
      const Mx = comm.Mx(x);
      const Mxn = comm.Mx(x + n);
      const Nx = comm.Nx(x);
      const Nxn = comm.Nx(x + n);
      const Nxt = comm.Nx(x + t);
      const Rx = comm.Rx(x);
      const Rxn = comm.Rx(x + n);
      const Ax_n = Dx > 0 ? (Mx - Mxn + Dxn) / Dx : 0;
      const Ex_n = Dx > 0 ? Dxn / Dx : 0;
      const ax_n = Dx > 0 ? (Nx - Nxn) / Dx : 0;
      const ax_t = Dx > 0 ? (Nx - Nxt) / Dx : 0;
      const IAx_n = Dx > 0 ? t === 1 ? (Mx - Mxn) / Dx : (Rx - Rxn - n * Mxn) / Dx : 0;
      const NP_1 = ax_t > 0 ? Ax_n / ax_t : 0;
      const NP_2 = ax_n - IAx_n > 0 ? Ex_n / (ax_n - IAx_n) : 0;
      return {
        Dx,
        Dxn,
        Dx1,
        Dx2,
        Dx3,
        Mx,
        Mxn,
        Nx,
        Nxn,
        Nxt,
        Rx,
        Rxn,
        Ax_n,
        Ex_n,
        ax_n,
        ax_t,
        IAx_n,
        NP_1,
        NP_2
      };
    }
    /**
     * Аквизиционная нагрузка alfa.
     * При t = 1: alfa = H4.
     * Иначе: alfa = G2 + G3×D(x+1)/D(x) + G4×D(x+2)/D(x) + G5×D(x+3)/D(x).
     */
    _calcAlfa(expenses, vals, t) {
      if (t === 1) return expenses.H4;
      const { Dx, Dx1, Dx2, Dx3 } = vals;
      let alfa = expenses.G2;
      if (Dx > 0) {
        alfa += expenses.G3 * Dx1 / Dx;
        if (expenses.G4 > 0) alfa += expenses.G4 * Dx2 / Dx;
        if (expenses.G5 > 0) alfa += expenses.G5 * Dx3 / Dx;
      }
      return alfa;
    }
    // ─── Брутто-ставка ───────────────────────────────────────────────────────────
    calcGrossPremiumRate(x, n, t, gender, deathBenefitType = "full_sum_assured", kMult = 1, lAdd = 0) {
      const rate = this._getRate(n);
      const comm = this.engine.getCommutationTable(gender, kMult, lAdd, rate);
      const vals = this._actuarialValues(comm, x, n, t);
      const expenses = this._getExpenses(n, t);
      const { G6, G7 } = expenses;
      const { Ax_n, Ex_n, ax_n, ax_t, IAx_n } = vals;
      const alfa = this._calcAlfa(expenses, vals, t);
      const num1 = Ax_n + G7 * ax_n;
      const den1 = ax_t - G6 * ax_t - alfa;
      const BP_1 = den1 > 0 ? num1 / den1 : 0;
      const num2 = Ex_n + G7 * ax_n;
      const den2 = ax_t - IAx_n - G6 * ax_t - alfa;
      const BP_2 = den2 > 0 ? num2 / den2 : 0;
      const BP = deathBenefitType === "paid_premiums" ? BP_2 : BP_1;
      const NP = deathBenefitType === "paid_premiums" ? vals.NP_2 : vals.NP_1;
      return { ...vals, ...expenses, alfa, BP_1, BP_2, BP, NP, interestRate: rate };
    }
    // ─── Расчёт премии по заданной СС ────────────────────────────────────────────
    calculatePremium(dob, gender, term, frequency, sumAssured, deathBenefitType = "full_sum_assured", kMult = 1, lAdd = 0) {
      const x = PolicyCalculator.calculateAge(dob);
      const t = frequency === "single" ? 1 : term;
      const vals = this.calcGrossPremiumRate(x, term, t, gender, deathBenefitType, kMult, lAdd);
      const { BP, NP, interestRate } = vals;
      const freqFactor = this._freqFactor(frequency);
      const annualPremium = roundHalfUp(BP * sumAssured);
      const grossPremium = frequency === "single" ? annualPremium : roundHalfUp(BP * sumAssured * freqFactor);
      return {
        age: x,
        term,
        paymentTerm: t,
        gender,
        frequency,
        deathBenefitType,
        sumAssured,
        interestRate,
        BP_rate: BP,
        BP_1: vals.BP_1,
        BP_2: vals.BP_2,
        NP_rate: NP,
        annualPremium,
        grossPremium,
        netPremium: NP * sumAssured,
        freqFactor,
        actuarial: vals
      };
    }
    // ─── Расчёт СС по заданной премии ────────────────────────────────────────────
    calculateSumAssured(dob, gender, term, frequency, premium, deathBenefitType = "full_sum_assured", kMult = 1, lAdd = 0) {
      const x = PolicyCalculator.calculateAge(dob);
      const t = frequency === "single" ? 1 : term;
      const vals = this.calcGrossPremiumRate(x, term, t, gender, deathBenefitType, kMult, lAdd);
      const { BP, NP, interestRate } = vals;
      const freqFactor = this._freqFactor(frequency);
      let sumAssured;
      if (frequency === "single") {
        sumAssured = BP > 0 ? premium / BP : 0;
      } else {
        sumAssured = BP > 0 ? premium / (BP * freqFactor) : 0;
      }
      sumAssured = Math.round(sumAssured * 100) / 100;
      const annualPremium = roundHalfUp(BP * sumAssured);
      const grossPremium = frequency === "single" ? annualPremium : roundHalfUp(BP * sumAssured * freqFactor);
      return {
        age: x,
        term,
        paymentTerm: t,
        gender,
        frequency,
        deathBenefitType,
        sumAssured,
        interestRate,
        BP_rate: BP,
        BP_1: vals.BP_1,
        BP_2: vals.BP_2,
        NP_rate: NP,
        annualPremium,
        grossPremium,
        netPremium: NP * sumAssured,
        freqFactor,
        actuarial: vals
      };
    }
    // ─── Обратный расчёт с учётом райдеров ───────────────────────────────────────
    calculateSumAssuredWithRiders(dob, gender, term, frequency, totalPremium, deathBenefitType, ridersCalc, saLinkedKeys, fixedRiders, kMult = 1, lAdd = 0) {
      if (!totalPremium || !term) {
        return this.calculateSumAssured(
          dob,
          gender,
          term,
          frequency,
          0,
          deathBenefitType,
          kMult,
          lAdd
        );
      }
      const x = PolicyCalculator.calculateAge(dob);
      const t = frequency === "single" ? 1 : term;
      const vals = this.calcGrossPremiumRate(x, term, t, gender, deathBenefitType, kMult, lAdd);
      const { BP: bpRate, NP, interestRate, BP_1, BP_2 } = vals;
      if (!bpRate) {
        return this.calculateSumAssured(
          dob,
          gender,
          term,
          frequency,
          0,
          deathBenefitType,
          kMult,
          lAdd
        );
      }
      const freqFactor = this._freqFactor(frequency);
      let saLinkedTariffSum = 0;
      for (const rk of saLinkedKeys) {
        saLinkedTariffSum += this._getSimpleRiderGrossTariff(rk);
      }
      let fixedTotal = 0;
      for (const [rk, rs] of fixedRiders) {
        const riderSum = parseFloat(rs);
        if (riderSum > 0) {
          const r = ridersCalc.calculateSimpleRider(rk, riderSum, term, frequency);
          fixedTotal += r.riderPremium;
        }
      }
      const tpSmooth = (sa) => {
        const main = frequency === "single" ? bpRate * sa : bpRate * sa * freqFactor;
        let linked = 0;
        for (const rk of saLinkedKeys) {
          linked += ridersCalc.calculateSimpleRider(rk, sa, term, frequency).riderPremium;
        }
        return main + linked + fixedTotal;
      };
      const tpRound = (sa) => {
        const sac = roundHalfUp(sa);
        const main = frequency === "single" ? roundHalfUp(bpRate * sac) : roundHalfUp(bpRate * sac * freqFactor);
        let linked = 0;
        for (const rk of saLinkedKeys) {
          linked += ridersCalc.calculateSimpleRider(rk, sac, term, frequency).riderPremium;
        }
        return main + linked + fixedTotal;
      };
      let saEst = frequency === "single" ? totalPremium / bpRate * 2 : totalPremium / (bpRate * freqFactor) * 2;
      let saLo = 0, saHi = saEst;
      while (tpSmooth(saHi) < totalPremium) {
        saHi *= 2;
        if (saHi > 1e15) break;
      }
      for (let iter = 0; iter < 300; iter++) {
        const mid = (saLo + saHi) / 2;
        if (tpSmooth(mid) < totalPremium) saLo = mid;
        else saHi = mid;
        if (saHi - saLo < 1e-6) break;
      }
      const saSmooth = (saLo + saHi) / 2;
      const totalRate = (bpRate + saLinkedTariffSum) * (frequency === "single" ? 1 : freqFactor);
      const saCont = totalRate > 0 ? (totalPremium - fixedTotal) / totalRate : saSmooth;
      let bestSA = saSmooth;
      let bestDiff = Math.abs(tpRound(saSmooth) - totalPremium);
      const candidates = [];
      for (let off = -5; off <= 5; off++) candidates.push(Math.round(saSmooth) + off);
      for (const d of [-0.5, -0.25, -0.1, -0.01, 0, 0.01, 0.1, 0.25, 0.5]) candidates.push(saSmooth + d);
      candidates.push(saCont);
      for (let off = -5; off <= 5; off++) candidates.push(Math.round(saCont) + off);
      for (const d of [-0.5, -0.25, -0.1, -0.01, 0, 0.01, 0.1, 0.25, 0.5]) candidates.push(saCont + d);
      for (const sa of candidates) {
        if (sa <= 0) continue;
        const diff = Math.abs(tpRound(sa) - totalPremium);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestSA = sa;
        }
      }
      const sumAssured = Math.round(bestSA * 100) / 100;
      const annualPremium = roundHalfUp(bpRate * sumAssured);
      const grossPremium = frequency === "single" ? annualPremium : roundHalfUp(bpRate * sumAssured * freqFactor);
      return {
        age: x,
        term,
        paymentTerm: t,
        gender,
        frequency,
        deathBenefitType,
        sumAssured,
        interestRate,
        BP_rate: bpRate,
        BP_1,
        BP_2,
        NP_rate: NP,
        annualPremium,
        grossPremium,
        netPremium: NP * sumAssured,
        freqFactor,
        actuarial: vals
      };
    }
    _getSimpleRiderGrossTariff(riderKey) {
      var _a;
      const rc = ((_a = this.config.riders) == null ? void 0 : _a[riderKey]) ?? {};
      if (rc.type) return 0;
      const bt = rc.tariff ?? 0;
      return roundHalfUp(bt * (1 + (rc.expenses ?? 0)) / (1 - (rc.acquisition ?? 0)), 4);
    }
    // ─── Таблица резервов ─────────────────────────────────────────────────────────
    /**
     * Резервы и выкупные суммы по годам.
     *
     * Резерв (для отображения) — Ax-based:
     *   reserve_rate = Ax:n_k + G7×ax:n_k + BP×(alfa_k + G6×ax:t_k − ax:t_k)
     *
     * Выкупная сумма зависит от типа защиты:
     *   full_sum_assured → surr_base = reserve_rate
     *   paid_premiums    → surr_base = Ex:n_k + G7×ax:n_k + BP×IAx:n_k
     *                                  + BP×(alfa_k + G6×ax:t_k − ax:t_k)
     *   surrender_rate = surr_base − (1 − surr_base) × G8
     *
     * Замечание: IAx:n_k для paid_premiums делится на D(x), НЕ D(x+k) — как в engine.js.
     */
    calculateReserves(dob, gender, term, frequency, sumAssured, deathBenefitType = "full_sum_assured", kMult = 1, lAdd = 0) {
      const x = PolicyCalculator.calculateAge(dob);
      const t = frequency === "single" ? 1 : term;
      const rate = this._getRate(term);
      const comm = this.engine.getCommutationTable(gender, kMult, lAdd, rate);
      const base = this._actuarialValues(comm, x, term, t);
      const expenses = this._getExpenses(term, t);
      const { G6, G7, G8 } = expenses;
      const alfa0 = this._calcAlfa(expenses, base, t);
      let BP;
      if (deathBenefitType === "paid_premiums") {
        const num = base.Ex_n + G7 * base.ax_n;
        const den = base.ax_t - base.IAx_n - G6 * base.ax_t - alfa0;
        BP = den > 0 ? num / den : 0;
      } else {
        const num = base.Ax_n + G7 * base.ax_n;
        const den = base.ax_t - G6 * base.ax_t - alfa0;
        BP = den > 0 ? num / den : 0;
      }
      const Dx = comm.Dx(x);
      const Mxn = comm.Mx(x + term);
      const Dxn = comm.Dx(x + term);
      const Nxn = comm.Nx(x + term);
      const Nxt = comm.Nx(x + t);
      const Rxn = comm.Rx(x + term);
      const reserves = [];
      for (let k = 1; k <= term; k++) {
        const xk = x + k;
        const Dxk = comm.Dx(xk);
        if (Dxk === 0) {
          reserves.push({
            year: k,
            age: xk,
            reserveRate: 0,
            surrenderRate: 0,
            reserve: 0,
            surrender: 0,
            reducedSA: 0
          });
          continue;
        }
        const Mxk = comm.Mx(xk);
        const Nxk = comm.Nx(xk);
        const Rxk = comm.Rx(xk);
        const Ax_n_k = (Mxk - Mxn + Dxn) / Dxk;
        const Ex_n_k = Dxn / Dxk;
        const ax_n_k = (Nxk - Nxn) / Dxk;
        const ax_t_k = k < t ? (Nxk - Nxt) / Dxk : 0;
        let alfa_k = 0;
        if (t > 1) {
          if (k === 1) {
            alfa_k = expenses.G3;
            if (expenses.G4 > 0 && Dxk > 0) alfa_k += expenses.G4 * comm.Dx(x + 2) / Dxk;
            if (expenses.G5 > 0 && Dxk > 0) alfa_k += expenses.G5 * comm.Dx(x + 3) / Dxk;
          } else if (k === 2) {
            alfa_k = expenses.G4 ?? 0;
            if (expenses.G5 > 0 && Dxk > 0) alfa_k += expenses.G5 * comm.Dx(x + 3) / Dxk;
          } else if (k === 3) {
            alfa_k = expenses.G5 ?? 0;
          }
        }
        const reserveRate = Ax_n_k + G7 * ax_n_k + BP * (alfa_k + G6 * ax_t_k - ax_t_k);
        let surrenderBase;
        let IAx_n_k = 0;
        if (deathBenefitType === "paid_premiums") {
          IAx_n_k = (Rxk - Rxn - (term - k) * Mxn) / Dx;
          const IAterm = t === 1 ? (Mxk - Mxn) / Dxk : IAx_n_k;
          surrenderBase = Ex_n_k + G7 * ax_n_k + BP * IAterm + BP * (alfa_k + G6 * ax_t_k - ax_t_k);
        } else {
          surrenderBase = reserveRate;
        }
        const surrenderRate = surrenderBase - (1 - surrenderBase) * G8;
        const reserve = reserveRate > 0 ? roundHalfUp(reserveRate * sumAssured) : 0;
        const surrender = surrenderRate > 0 ? roundHalfUp(surrenderRate * sumAssured) : 0;
        const reducedSA = surrenderRate > 0 && frequency !== "single" && Ax_n_k > 0 ? roundHalfUp(surrender / Ax_n_k) : 0;
        reserves.push({
          year: k,
          age: xk,
          Ax_n_k,
          Ex_n_k,
          ax_n_k,
          ax_t_k,
          IAx_n_k,
          alfa_k,
          reserveRate,
          surrenderRate,
          reserve,
          surrender,
          reducedSA
        });
      }
      return reserves;
    }
    // ─── Полный расчёт ────────────────────────────────────────────────────────────
    fullCalculation(params, ridersCalc = null) {
      const {
        dob,
        gender,
        term,
        frequency,
        deathBenefitType = "full_sum_assured",
        mode = "sa_to_premium",
        saLinkedKeys = [],
        fixedRiders = [],
        kMult = 1,
        lAdd = 0
      } = params;
      let result, sumAssured;
      if (mode === "sa_to_premium") {
        result = this.calculatePremium(
          dob,
          gender,
          term,
          frequency,
          params.sumAssured,
          deathBenefitType,
          kMult,
          lAdd
        );
        sumAssured = params.sumAssured;
      } else {
        if (ridersCalc && (saLinkedKeys.length > 0 || fixedRiders.length > 0)) {
          result = this.calculateSumAssuredWithRiders(
            dob,
            gender,
            term,
            frequency,
            params.premium,
            deathBenefitType,
            ridersCalc,
            saLinkedKeys,
            fixedRiders,
            kMult,
            lAdd
          );
        } else {
          result = this.calculateSumAssured(
            dob,
            gender,
            term,
            frequency,
            params.premium,
            deathBenefitType,
            kMult,
            lAdd
          );
        }
        sumAssured = result.sumAssured;
      }
      const reserves = this.calculateReserves(
        dob,
        gender,
        term,
        frequency,
        sumAssured,
        deathBenefitType,
        kMult,
        lAdd
      );
      return { ...result, reserves };
    }
  }
  class RidersCalculator {
    constructor(engine, config = PRODUCT_CONFIG) {
      this.engine = engine;
      this.config = config;
      this.ridersConfig = config.riders ?? {};
      this.freqAdj = config.frequencyAdjustment;
    }
    _freqFactor(frequency) {
      return frequency === "single" ? 1 : this.freqAdj[frequency] ?? 1;
    }
    // ─── Простой доп (SA-linked или fixed-sum) ────────────────────────────────
    calculateSimpleRider(riderName, riderSum, term, frequency, kMult = 1, lAdd = 0) {
      const rc = this.ridersConfig[riderName] ?? {};
      const baseTariff = rc.tariff ?? 0;
      const expenseRate = rc.expenses ?? 0;
      const acquisition = rc.acquisition ?? 0;
      const grossTariff = roundHalfUp(
        (baseTariff * kMult + lAdd) * (1 + expenseRate) / (1 - acquisition),
        4
      );
      const freqFactor = this._freqFactor(frequency);
      const annualPremium = grossTariff * riderSum;
      const riderPremium = frequency === "single" ? roundHalfUp(annualPremium * term) : roundHalfUp(annualPremium * freqFactor);
      return {
        riderName,
        baseTariff,
        grossTariff,
        riderSum,
        annualPremium: Math.round(annualPremium * 100) / 100,
        riderPremium,
        frequency
      };
    }
    // ─── Расчёт всех выбранных допов ──────────────────────────────────────────
    /**
     * @param {Object} params
     * @param {number} params.n        — срок договора
     * @param {string} params.frequency
     * @param {number} params.sumAssured
     * @param {Object} params.ridersSelection — { riderName: { enabled, sum } }
     */
    calculateAllRiders(params) {
      const {
        n,
        frequency,
        sumAssured,
        ridersSelection = {},
        kMult = 1,
        lAdd = 0
      } = params;
      const results = {};
      let totalRiderPremium = 0;
      const saLinkedRiders = ["accidental_death", "disability_accident_lumpsum"];
      for (const riderName of saLinkedRiders) {
        const sel = ridersSelection[riderName] ?? {};
        if (sel.enabled) {
          const riderSum = sel.sum ?? sumAssured;
          const r = this.calculateSimpleRider(riderName, riderSum, n, frequency, kMult, lAdd);
          results[riderName] = r;
          totalRiderPremium += r.riderPremium;
        }
      }
      const fixedRiders = ["trauma", "hospitalization"];
      for (const riderName of fixedRiders) {
        const sel = ridersSelection[riderName] ?? {};
        if (sel.enabled) {
          const riderSum = sel.sum ?? 0;
          if (riderSum > 0) {
            const r = this.calculateSimpleRider(riderName, riderSum, n, frequency, kMult, lAdd);
            results[riderName] = r;
            totalRiderPremium += r.riderPremium;
          }
        }
      }
      return { riders: results, totalRiderPremium };
    }
  }
  const GROUP1 = ["accidental_death"];
  const GROUP2 = ["disability_accident_lumpsum"];
  const GROUP3 = ["trauma", "hospitalization"];
  const ALLOWED_RIDERS = [...GROUP1, ...GROUP2, ...GROUP3];
  const SA_LINKED_KEYS = ["accidental_death", "disability_accident_lumpsum"];
  const FIXED_SUM_KEYS = ["trauma", "hospitalization"];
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
  function getProductConfig() {
    return PRODUCT_CONFIG;
  }
  function withReferenceDate(inputs, fn) {
    if (!inputs || !inputs.today) return fn();
    setReferenceDate(inputs.today);
    try {
      return fn();
    } finally {
      setReferenceDate(null);
    }
  }
  function validate(inputs) {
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
      premium
    } = inputs;
    const { minTerm, maxTerm, maxExitAge, minAge, allowedFrequencies } = PRODUCT_CONFIG;
    if (!dob) {
      errors.push({ code: "dobRequired" });
    } else {
      const age = PolicyCalculator.calculateAge(dob);
      if (age < 0) {
        errors.push({ code: "dobInvalid" });
      } else if (age < minAge) {
        errors.push({ code: "minAge", params: { age, min: minAge } });
      } else if (age + minTerm > maxExitAge) {
        errors.push({ code: "ageTooHigh", params: { age, maxAge: maxExitAge - minTerm, max: maxExitAge } });
      }
      const exitAge = age + (term || 0);
      if (term && exitAge > maxExitAge) {
        errors.push({ code: "exitAgeExceeds", params: { exitAge, max: maxExitAge } });
      }
    }
    if (!gender || !["male", "female"].includes(gender)) {
      errors.push({ code: "genderRequired" });
    }
    if (!term || term < minTerm || term > maxTerm) {
      errors.push({ code: "termRange", params: { min: minTerm, max: maxTerm } });
    }
    if (!frequency) {
      errors.push({ code: "frequencyRequired" });
    } else if (allowedFrequencies && !allowedFrequencies.includes(frequency)) {
      errors.push({ code: "frequencyNotAllowed", params: { frequency } });
    }
    if (mode === "sa_to_premium") {
      if (!sumAssured || sumAssured <= 0) {
        errors.push({ code: "sumAssuredRequired" });
      }
    } else if (!premium || premium <= 0) {
      errors.push({ code: "premiumRequired" });
    }
    return errors;
  }
  function calculate(inputs) {
    return withReferenceDate(inputs, () => calculateInner(inputs));
  }
  function calculateInner(inputs) {
    const errors = validateInner(inputs);
    if (errors.length > 0) {
      return { ok: false, errors, result: null };
    }
    const { calculator, ridersCalc } = getEngine();
    const {
      dob,
      gender,
      term,
      frequency,
      mode = "sa_to_premium",
      deathBenefitType = "full_sum_assured",
      sumAssured,
      premium,
      _usdRate,
      usdRate: usdRateExplicit,
      riders: ridersSelection = {},
      kMult = 1,
      lAdd = 0
    } = inputs;
    const usdRate = usdRateExplicit ?? _usdRate ?? PRODUCT_CONFIG.defaultUsdRate;
    const allowedRidersSelection = Object.fromEntries(
      Object.entries(ridersSelection).filter(([key]) => ALLOWED_RIDERS.includes(key))
    );
    const saLinkedKeys = SA_LINKED_KEYS.filter((k) => {
      var _a;
      return (_a = allowedRidersSelection[k]) == null ? void 0 : _a.enabled;
    });
    const fixedRiders = FIXED_SUM_KEYS.filter((k) => {
      var _a;
      return (_a = allowedRidersSelection[k]) == null ? void 0 : _a.enabled;
    }).map((k) => [k, allowedRidersSelection[k].sum ?? 0]).filter(([, s]) => s > 0);
    let baseResult = calculator.fullCalculation({
      dob,
      gender,
      term,
      frequency,
      mode,
      deathBenefitType,
      sumAssured,
      premium,
      saLinkedKeys,
      fixedRiders,
      kMult,
      lAdd
    }, ridersCalc);
    let finalResult = baseResult;
    if (mode === "premium_to_sa" && (saLinkedKeys.length > 0 || fixedRiders.length > 0)) {
      finalResult = calculator.calculateSumAssuredWithRiders(
        dob,
        gender,
        term,
        frequency,
        premium,
        deathBenefitType,
        ridersCalc,
        saLinkedKeys,
        fixedRiders,
        kMult,
        lAdd
      );
      const reserves = calculator.calculateReserves(
        dob,
        gender,
        term,
        frequency,
        finalResult.sumAssured,
        deathBenefitType,
        kMult,
        lAdd
      );
      finalResult = { ...finalResult, reserves };
    }
    const finalRidersResult = ridersCalc.calculateAllRiders({
      n: term,
      frequency,
      sumAssured: finalResult.sumAssured,
      ridersSelection: allowedRidersSelection,
      kMult,
      lAdd
    });
    const totalRiderPremium = ALLOWED_RIDERS.reduce((sum, key) => {
      const rider = finalRidersResult.riders[key];
      return sum + ((rider == null ? void 0 : rider.riderPremium) ?? 0);
    }, 0);
    const totalPremium = finalResult.grossPremium + totalRiderPremium;
    const maturityAmount = finalResult.sumAssured;
    const minAnnualKzt = (PRODUCT_CONFIG.minAnnualPremiumUsd ?? 1e3) * (usdRate || PRODUCT_CONFIG.defaultUsdRate);
    const annualPremiumKzt = Math.round(finalResult.annualPremium ?? 0);
    const minPremiumWarning = annualPremiumKzt > 0 && annualPremiumKzt < minAnnualKzt ? { minAnnualKzt: Math.round(minAnnualKzt), annualPremium: annualPremiumKzt, usdRate: usdRate || PRODUCT_CONFIG.defaultUsdRate } : null;
    const usd = (kzt) => usdRate > 0 ? Math.round(kzt / usdRate * 100) / 100 : 0;
    const finalSA = finalResult.sumAssured;
    const postErrs = [];
    const hasRiderOverSA = Object.values(allowedRidersSelection).some(
      (r) => (r == null ? void 0 : r.enabled) && typeof r.sum === "number" && r.sum > finalSA
    );
    if (hasRiderOverSA) postErrs.push({ code: "riderSumExceedsSA" });
    const insuredAge = PolicyCalculator.calculateAge(dob);
    const CHILD_MIN_AGE = 7, CHILD_MAX_AGE = 17, CHILD_MAX_SA = 5e6;
    if (insuredAge >= CHILD_MIN_AGE && insuredAge <= CHILD_MAX_AGE && finalSA > CHILD_MAX_SA) {
      postErrs.push({
        code: "childMaxSA",
        params: { age: insuredAge, min: CHILD_MIN_AGE, max: CHILD_MAX_AGE, sa: CHILD_MAX_SA }
      });
    }
    if (minPremiumWarning) {
      postErrs.push({
        code: "minPremiumUsd",
        params: { minUsd: PRODUCT_CONFIG.minAnnualPremiumUsd ?? 1e3 }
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
        sumAssuredUsd: usd(finalResult.sumAssured),
        annualPremiumUsd: usd(finalResult.annualPremium),
        grossPremiumUsd: usd(finalResult.grossPremium),
        totalPremiumUsd: usd(totalPremium),
        minPremiumWarning,
        calcDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
      }
    };
  }
  function calculateJson(inputsJson) {
    let parsed;
    try {
      parsed = JSON.parse(inputsJson);
    } catch (e) {
      return JSON.stringify({ ok: false, errors: [{ code: "badInput", params: { message: String(e && e.message) } }], result: null });
    }
    try {
      return JSON.stringify(calculate(parsed));
    } catch (e) {
      return JSON.stringify({ ok: false, errors: [{ code: "internal", params: { message: String(e && e.message) } }], result: null });
    }
  }
  exports.ALLOWED_RIDERS = ALLOWED_RIDERS;
  exports.GROUP1 = GROUP1;
  exports.GROUP2 = GROUP2;
  exports.GROUP3 = GROUP3;
  exports.calculate = calculate;
  exports.calculateJson = calculateJson;
  exports.getProductConfig = getProductConfig;
  exports.validate = validate;
  Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
  return exports;
}({});
