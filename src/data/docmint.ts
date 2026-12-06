const invoice = {
  id: 'INV-2026-001', supplier: 'Example Supplies',
  equipment: 8500, accessories: 1500,
  taxPercent: 9, billed: 12300, statementGst: 1800,
} as const;
const taxable = invoice.equipment + invoice.accessories;
const cgst = taxable * invoice.taxPercent / 100;
const sgst = cgst;
const gst = cgst + sgst;
const expected = taxable + gst;
const pnl = { revenue: 125000, cogs: 75000, expenses: 20000 } as const;
const gross = pnl.revenue - pnl.cogs;
const operating = gross - pnl.expenses;

export const sample = {
  ...invoice, taxable, cgst, sgst, gst, expected,
  discrepancy: invoice.billed - expected,
  gstDifference: gst - invoice.statementGst,
  equipmentShare: 100 * invoice.equipment / taxable,
  accessoriesShare: 100 * invoice.accessories / taxable,
  ...pnl, gross, operating, margin: 100 * operating / pnl.revenue,
};
const currency = new Intl.NumberFormat('en-US');
export const inr = (value: number) => 'INR ' + currency.format(value);
