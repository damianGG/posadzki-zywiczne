// Business rules confirmed by the owner on 2026-12-02. Shared by web, PDF, REST and MCP.
export const CALCULATOR_PRICE_TERMS = {
  price_basis: "net" as const,
  vat_included: false,
  vat_rate: null,
  vat_note: "Wszystkie stawki i kwoty są netto. Stawkę VAT i cenę brutto potwierdzamy w indywidualnej ofercie.",
};

export const CALCULATOR_PRICE_NOTE = "Kwoty netto, bez VAT. Cokół w cenie. Ostateczny zakres i cenę potwierdzamy w ofercie.";
export const CALCULATOR_WARRANTY_NOTE = "Okres i zakres gwarancji określamy w ofercie i umowie. Gwarancja 10 lat dotyczy systemów balkonowych na warunkach oferty i umowy; nie jest ogólną gwarancją dla każdego rodzaju posadzki.";

// The legacy CMS row has a zero rate but an unset inclusion flag. Do not infer
// that every zero-priced service is included; this rule applies only to cokol.
export function applyConfirmedServiceTerms<T extends { service_id: string; is_included_in_floor_price?: boolean }>(service: T): T {
  return service.service_id === "cokol"
    ? { ...service, is_included_in_floor_price: true }
    : service;
}
