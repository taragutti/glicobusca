const accents = /[\u0300-\u036f]/g;

export function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(accents, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function slugify(value: string) {
  return normalizeText(value).replaceAll(" ", "-");
}

export function formatMoney(value: number | null) {
  if (value === null) return "Consultar";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function productImage(label: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420"><rect width="640" height="420" fill="${color}"/><rect x="72" y="72" width="496" height="276" rx="26" fill="white" opacity=".88"/><circle cx="162" cy="160" r="54" fill="${color}" opacity=".24"/><rect x="238" y="132" width="244" height="28" rx="14" fill="#24323f" opacity=".85"/><rect x="238" y="184" width="300" height="20" rx="10" fill="#5b6874" opacity=".55"/><rect x="238" y="226" width="220" height="20" rx="10" fill="#5b6874" opacity=".35"/><text x="92" y="322" fill="#17212b" font-family="Arial, sans-serif" font-size="28" font-weight="700">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
