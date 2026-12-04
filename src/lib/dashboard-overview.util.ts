export function formatAxisBdt(value: number): string {
  if (value === 0) return "৳0";
  if (value >= 100000) return `৳${(value / 100000).toFixed(1)}L`;
  return `৳${Math.round(value / 1000)}k`;
}

export function formatTooltipBdt(value: number): string {
  return `৳${value.toLocaleString("en-IN")}`;
}

export function buildSparklinePoints(values: readonly number[]): string {
  if (values.length === 0) return "";
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const width = 140;
  const height = 40;
  const pad = 4;

  return values
    .map((val, idx) => {
      const x =
        values.length === 1 ? width / 2 : (idx / (values.length - 1)) * width;
      const y = height - pad - ((val - min) / range) * (height - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}
