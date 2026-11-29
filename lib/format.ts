const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return `₹${inrFormatter.format(Math.round(amount))}`;
}
