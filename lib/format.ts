export const formatCurrency = (n: number | null) =>
  n == null
    ? "—"
    : `$${n.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;

/** YYYY-MM-DD in the viewer's own time zone (toISOString() would use UTC). */
export const toLocalISODate = (date: Date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};
