/** Prix formaté, ou « Prix sur demande » si aucun prix n'est renseigné. */
export function formatPrice(value: number | null | undefined, currency: string): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "Prix sur demande";
  }
  return `${value.toLocaleString("fr-FR")} ${currency}`;
}

/** Prix formaté sans devise, ou null si absent. */
export function formatAmount(value: number | null | undefined): string | null {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return null;
  }
  return value.toLocaleString("fr-FR");
}
