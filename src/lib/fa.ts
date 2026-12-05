const digits = "۰۱۲۳۴۵۶۷۸۹";

export function toFa(input: number | string): string {
  return String(input).replace(/\d/g, (d) => digits[Number(d)]);
}

export function clock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return toFa(`${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
}
