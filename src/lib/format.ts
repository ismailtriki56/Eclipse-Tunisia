/**
 * Formatting helpers.
 *
 * Money is stored as an integer/decimal amount plus an explicit ISO-4217
 * currency code. Never assume a single global currency (see spec §5.12).
 */

type LocaleCode = "en" | "fr" | "ar";

const localeMap: Record<LocaleCode, string> = {
  en: "en-GB",
  fr: "fr-FR",
  ar: "ar-TN",
};

function toBcp47(locale: LocaleCode): string {
  return localeMap[locale] ?? "en-GB";
}

const currencyFormatterCache = new Map<string, Intl.NumberFormat>();
const numberFormatterCache = new Map<string, Intl.NumberFormat>();

function currencyFormatter(currency: string, locale: string): Intl.NumberFormat {
  const key = `${locale}:${currency}`;
  const cached = currencyFormatterCache.get(key);
  if (cached) return cached;
  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });
  currencyFormatterCache.set(key, formatter);
  return formatter;
}

function numberFormatter(locale: string, options: Intl.NumberFormatOptions = {}): Intl.NumberFormat {
  const key = `${locale}:${JSON.stringify(options)}`;
  const cached = numberFormatterCache.get(key);
  if (cached) return cached;
  const formatter = new Intl.NumberFormat(locale, options);
  numberFormatterCache.set(key, formatter);
  return formatter;
}

export function formatMoney(
  amount: number,
  currency: string,
  locale: LocaleCode = "en",
): string {
  try {
    return currencyFormatter(currency, toBcp47(locale)).format(amount);
  } catch {
    return `${amount} ${currency}`;
  }
}

export function formatNumber(
  value: number,
  locale: LocaleCode = "en",
  options: Intl.NumberFormatOptions = {},
): string {
  try {
    return numberFormatter(toBcp47(locale), options).format(value);
  } catch {
    return String(value);
  }
}

export function formatDecimal(
  value: number,
  locale: LocaleCode = "en",
  minimumFractionDigits = 1,
  maximumFractionDigits = 1,
): string {
  return formatNumber(value, locale, {
    minimumFractionDigits,
    maximumFractionDigits,
  });
}

export function formatPercent(
  value: number,
  locale: LocaleCode = "en",
  minimumFractionDigits = 0,
  maximumFractionDigits = 0,
): string {
  return formatNumber(value, locale, {
    style: "percent",
    minimumFractionDigits,
    maximumFractionDigits,
  });
}

export function formatDegrees(
  value: number,
  locale: LocaleCode = "en",
  minimumFractionDigits = 0,
  maximumFractionDigits = 0,
): string {
  return formatNumber(value, locale, {
    minimumFractionDigits,
    maximumFractionDigits,
  });
}

/**
 * Format an eclipse contact time for a specific IANA time zone.
 * Returns null when the input is null so callers can show an explicit
 * "not applicable" state rather than a fabricated time.
 */
export function formatTimeInZone(
  iso: string | null,
  timeZone: string,
  locale = "en-GB",
): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  try {
    return new Intl.DateTimeFormat(locale, {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
    }).format(date);
  } catch {
    return null;
  }
}

export function formatDuration(seconds: number | null): string | null {
  if (seconds === null) return null;
  const totalSeconds = Math.round(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  const remaining = totalSeconds % 60;
  if (minutes === 0) return `${remaining}s`;
  if (remaining === 0) return `${minutes} min`;
  return `${minutes} min ${remaining}s`;
}

export function formatHours(hours: number): string {
  if (hours < 24) return `${hours} h`;
  const days = Math.round(hours / 24);
  return `${days} day${days === 1 ? "" : "s"}`;
}
