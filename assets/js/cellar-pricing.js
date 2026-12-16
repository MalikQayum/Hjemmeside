((root, factory) => {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.EfoCellarPricing = api;
  }
})(typeof window !== "undefined" ? window : globalThis, () => {
  "use strict";

  const CELLAR_PRICE_ID = "price-008";
  const DEFAULT_BASE_YEAR = 2026;
  const DEFAULT_ANNUAL_INCREASE_PERCENT = 2;

  function roundMoney(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return 0;
    return Math.round((num + Number.EPSILON) * 100) / 100;
  }

  function getCurrentCopenhagenYear(now = new Date()) {
    try {
      const yearStr = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/Copenhagen",
        year: "numeric"
      }).format(now);
      const parsed = Number.parseInt(yearStr, 10);
      if (Number.isInteger(parsed) && parsed >= 2000 && parsed <= 2100) {
        return parsed;
      }
    } catch (_error) {
      // Fall back to local clock if Intl timeZone formatting is unavailable.
    }
    return now.getFullYear();
  }

  function getIndexationRule(row) {
    if (!row || typeof row !== "object") {
      return {
        isIndexed: false,
        baseAmount: 0,
        baseYear: DEFAULT_BASE_YEAR,
        annualIncreasePercent: 0
      };
    }

    const baseAmount = roundMoney(row.amount);
    const hasCustomRate = typeof row.annualIncreasePercent === "number" && Number.isFinite(row.annualIncreasePercent);
    const hasCustomBaseYear = Number.isInteger(row.baseYear);
    const isCellarRow = row.id === CELLAR_PRICE_ID;

    if (!isCellarRow && !hasCustomRate) {
      return {
        isIndexed: false,
        baseAmount,
        baseYear: DEFAULT_BASE_YEAR,
        annualIncreasePercent: 0
      };
    }

    const baseYear = hasCustomBaseYear ? row.baseYear : DEFAULT_BASE_YEAR;
    const annualIncreasePercent = hasCustomRate ? row.annualIncreasePercent : DEFAULT_ANNUAL_INCREASE_PERCENT;

    return {
      isIndexed: annualIncreasePercent > 0,
      baseAmount,
      baseYear,
      annualIncreasePercent
    };
  }

  function calculateIndexedAmount(row, targetYear = getCurrentCopenhagenYear()) {
    const rule = getIndexationRule(row);
    if (!rule.isIndexed) return rule.baseAmount;
    const year = Number.isInteger(targetYear) ? targetYear : getCurrentCopenhagenYear();
    const yearsElapsed = Math.max(0, year - rule.baseYear);
    const factor = Math.pow(1 + rule.annualIncreasePercent / 100, yearsElapsed);
    return roundMoney(rule.baseAmount * factor);
  }

  function calculateRoomMonthlyRent(areaM2, row, targetYear = getCurrentCopenhagenYear()) {
    const area = Number(areaM2);
    if (!Number.isFinite(area) || area <= 0) return null;
    const ratePerM2 = calculateIndexedAmount(row, targetYear);
    return roundMoney(area * ratePerM2);
  }

  function formatDanishNumber(value) {
    const rounded = roundMoney(value);
    const hasDecimals = Math.abs(rounded - Math.round(rounded)) > 1e-6;
    return new Intl.NumberFormat("da-DK", {
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: 2
    }).format(rounded);
  }

  function formatCurrency(value, { unit = "", style = "currency" } = {}) {
    const rounded = roundMoney(value);
    const hasDecimals = Math.abs(rounded - Math.round(rounded)) > 1e-6;
    const numberText = formatDanishNumber(rounded);
    const unitSuffix = unit ? ` ${unit}` : "";
    const dashSuffix = hasDecimals ? "" : ",-";

    if (style === "prisblad") return `Kr. ${numberText}${dashSuffix}${unitSuffix}`;
    if (style === "kr-dash") return `kr. ${numberText}${dashSuffix}`;
    if (style === "kr-dash-unit") return `kr. ${numberText}${dashSuffix}${unitSuffix}`;
    if (style === "currency-unit") return `${numberText} kr.${unitSuffix}`;
    if (style === "amount") return numberText;
    return `${numberText} kr.`;
  }

  function formatRowPrice(row, style = "currency", targetYear = getCurrentCopenhagenYear()) {
    const effectiveAmount = calculateIndexedAmount(row, targetYear);
    return formatCurrency(effectiveAmount, {
      unit: row?.unit || "",
      style
    });
  }

  function formatRegulationNote(row, currentYear = getCurrentCopenhagenYear()) {
    const rule = getIndexationRule(row);
    if (!rule.isIndexed) return "";
    const nextYear = Math.max(currentYear, rule.baseYear) + 1;
    const unit = row?.unit || "";
    const baseText = formatCurrency(rule.baseAmount, { unit, style: "currency-unit" });
    const nextText = formatCurrency(calculateIndexedAmount(row, nextYear), { unit, style: "currency-unit" });
    const pctText = formatDanishNumber(rule.annualIncreasePercent);
    return `Reguleres automatisk med +${pctText} % hvert år pr. 1. januar (basisår ${rule.baseYear}: ${baseText} · ${nextYear}: ${nextText}).`;
  }

  return {
    CELLAR_PRICE_ID,
    DEFAULT_BASE_YEAR,
    DEFAULT_ANNUAL_INCREASE_PERCENT,
    roundMoney,
    getCurrentCopenhagenYear,
    getIndexationRule,
    calculateIndexedAmount,
    calculateRoomMonthlyRent,
    formatDanishNumber,
    formatCurrency,
    formatRowPrice,
    formatRegulationNote
  };
});
