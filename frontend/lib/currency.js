export const formatPriceMAD = (value) => {
  const amount = Number(value || 0);
  if (!Number.isFinite(amount)) return "0 DH";
  return `${amount.toLocaleString("fr-MA")} DH`;
};
