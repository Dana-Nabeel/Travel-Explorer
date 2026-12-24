// Quick facts per country (static — REST Countries now needs an API key).
// `uni` is the country name as the Hipolabs universities API spells it.
export const COUNTRIES = {
  Greece: { code: "gr", capital: "Athens", currency: "Euro (€)", language: "Greek", uni: "Greece" },
  Indonesia: { code: "id", capital: "Jakarta", currency: "Rupiah (Rp)", language: "Indonesian", uni: "Indonesia" },
  Thailand: { code: "th", capital: "Bangkok", currency: "Baht (฿)", language: "Thai", uni: "Thailand" },
  Italy: { code: "it", capital: "Rome", currency: "Euro (€)", language: "Italian", uni: "Italy" },
  Tanzania: { code: "tz", capital: "Dodoma", currency: "Shilling (TSh)", language: "Swahili, English", uni: "Tanzania, United Republic of" },
  Mexico: { code: "mx", capital: "Mexico City", currency: "Peso ($)", language: "Spanish", uni: "Mexico" },
  Switzerland: { code: "ch", capital: "Bern", currency: "Franc (CHF)", language: "German, French, Italian", uni: "Switzerland" },
  Canada: { code: "ca", capital: "Ottawa", currency: "Dollar (C$)", language: "English, French", uni: "Canada" },
  France: { code: "fr", capital: "Paris", currency: "Euro (€)", language: "French", uni: "France" },
  "New Zealand": { code: "nz", capital: "Wellington", currency: "Dollar (NZ$)", language: "English, Māori", uni: "New Zealand" },
  Japan: { code: "jp", capital: "Tokyo", currency: "Yen (¥)", language: "Japanese", uni: "Japan" },
  Morocco: { code: "ma", capital: "Rabat", currency: "Dirham (MAD)", language: "Arabic, Berber", uni: "Morocco" },
  Peru: { code: "pe", capital: "Lima", currency: "Sol (S/)", language: "Spanish, Quechua", uni: "Peru" },
  Türkiye: { code: "tr", capital: "Ankara", currency: "Lira (₺)", language: "Turkish", uni: "Turkey" },
  Jordan: { code: "jo", capital: "Amman", currency: "Dinar (JD)", language: "Arabic", uni: "Jordan" },
  Spain: { code: "es", capital: "Madrid", currency: "Euro (€)", language: "Spanish", uni: "Spain" },
  "United Kingdom": { code: "gb", capital: "London", currency: "Pound (£)", language: "English", uni: "United Kingdom" },
  Vietnam: { code: "vn", capital: "Hanoi", currency: "Dong (₫)", language: "Vietnamese", uni: "Viet Nam" },
  Chile: { code: "cl", capital: "Santiago", currency: "Peso ($)", language: "Spanish", uni: "Chile" },
};

export const flagUrl = (code, w = 40) => `https://flagcdn.com/w${w}/${code}.png`;

/** ISO 4217 currency for each country code above (and a few common extras), for the converter. */
export const CURRENCY_BY_CODE = {
  gr: "EUR", it: "EUR", fr: "EUR", es: "EUR", de: "EUR", pt: "EUR", nl: "EUR", at: "EUR", ie: "EUR",
  id: "IDR", th: "THB", tz: "TZS", mx: "MXN", ch: "CHF", ca: "CAD", nz: "NZD", jp: "JPY", ma: "MAD",
  pe: "PEN", tr: "TRY", jo: "JOD", gb: "GBP", vn: "VND", cl: "CLP", us: "USD", au: "AUD", my: "MYR",
  kr: "KRW", cn: "CNY", in: "INR", ae: "AED", sa: "SAR", eg: "EGP", br: "BRL", za: "ZAR", sg: "SGD",
};
