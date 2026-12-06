import type { Locale } from './routes';

interface DocmintCopy {
  title: string; tagline: string; intro: string; disclosure: string;
  invoice: string; supplier: string; invoiceFields: readonly string[]; stages: readonly string[];
  reset: string; next: string; replay: string; progress: string;
  stageTitles: readonly string[]; descriptions: readonly string[];
  expected: string; billed: string; pending: string; leakage: string;
  gstLabels: readonly string[]; financeLabels: readonly string[];
  insightLabels: readonly string[]; insightNotes: readonly string[];
  capabilities: readonly (readonly [string, string])[];
  modulesTitle: string; modules: readonly string[];
}

export const docmintCopy: Record<Locale, DocmintCopy> = {
  en: {
    title: 'DOCMINT — Interactive product concept', tagline: 'From documents to decisions.',
    intro: 'Experience the proposed business and financial intelligence workflow.',
    disclosure: 'Interactive product concept using fictional financial data. Not a live accounting, GST filing or financial advisory engine.',
    invoice: 'Fictional intrastate purchase example', supplier: 'Example Supplies',
    invoiceFields: ['Invoice ID', 'Supplier', 'Equipment', 'Accessories', 'Taxable value', 'Illustrative CGST at 9%', 'Illustrative SGST at 9%', 'Expected total', 'Billed total'],
    stages: ['Capture', 'Extract', 'Verify', 'Approve', 'Analyze', 'GST', 'Financials', 'Insights'],
    reset: 'Reset demo', next: 'Next stage', replay: 'Replay workflow', progress: 'Workflow stages',
    stageTitles: ['Document captured.', 'Structured extraction', 'Billing discrepancy detected.', 'Human review required.', 'Purchase intelligence', 'GST reconciliation', 'Illustrative monthly P&L', 'Business intelligence report.'],
    descriptions: [
      'Ready for intelligent document extraction.',
      'Captured fields are organized for verification.',
      'The GST arithmetic matches the illustrative rate. The billed total contains an unexplained difference.',
      'Resolve the discrepancy before approving this document. Unresolved records stay outside finalized financial reports.',
      'The invoice is pending review. The discrepancy is excluded from verified line-item totals.',
      'The proposed reconciliation compares invoice records, external statements and accountant-provided records. Input tax credit eligibility remains subject to verification.',
      'This separate fictional approved-record dataset excludes the unresolved sample invoice.',
      'Sample observations help a business decide what to review next.',
    ],
    expected: 'Expected', billed: 'Billed', pending: 'Approval pending', leakage: 'Potential billing leakage',
    gstLabels: ['Recorded input GST', 'Illustrative statement GST', 'Arithmetic difference', 'CGST', 'SGST'],
    financeLabels: ['Revenue', 'Cost of goods sold', 'Gross profit', 'Operating expenses', 'Operating profit', 'Operating profit margin'],
    insightLabels: ['Billing risk', 'Profitability', 'GST reconciliation', 'Supplier intelligence'],
    insightNotes: ['Review the unresolved discrepancy', 'Illustrative operating profit margin', 'Review statement evidence and credit eligibility.', 'Compare historical supplier purchasing rates.'],
    capabilities: [
      ['Document intelligence', 'Digitize invoices, receipts and business documents, and extract structured records.'],
      ['Verification intelligence', 'Flag discrepancies, duplicate records, inconsistencies and billing errors for review.'],
      ['Workflow intelligence', 'Route human review, approvals and exceptions through consistent document workflows.'],
      ['Financial intelligence', 'Track purchasing, sales, expenses, gross and operating profit, performance and cash-flow visibility.'],
      ['GST intelligence', 'Review recorded input and output GST, CGST, SGST and IGST, verify arithmetic and reconcile against external and accountant-provided records.'],
      ['Supplier intelligence', 'Compare supplier prices, purchasing trends and unusual costs.'],
      ['Inventory intelligence', 'Connect stock-related financial analysis with valuation and cost of goods sold.'],
      ['Advisory intelligence', 'Surface risk flags, potential leakage and questions for business and qualified professional review.'],
    ],
    modulesTitle: 'Planned product modules',
    modules: ['Command Dashboard', 'AI Scanner', 'Verification', 'Review & Approval', 'Document Vault', 'Business Directory', 'Business Intelligence', 'Export Centre'],
  },
  kn: {
    title: 'DOCMINT — ಸಂವಾದಾತ್ಮಕ ಉತ್ಪನ್ನ ಪರಿಕಲ್ಪನೆ', tagline: 'ದಾಖಲೆಗಳಿಂದ ನಿರ್ಧಾರಗಳವರೆಗೆ.',
    intro: 'ಪ್ರಸ್ತಾವಿತ ವ್ಯವಹಾರ ಮತ್ತು ಹಣಕಾಸು ವಿಶ್ಲೇಷಣೆಯ ಕಾರ್ಯವಿಧಾನವನ್ನು ಅನುಭವಿಸಿ.',
    disclosure: 'ಕಾಲ್ಪನಿಕ ಹಣಕಾಸು ದತ್ತಾಂಶ ಬಳಸುವ ಸಂವಾದಾತ್ಮಕ ಉತ್ಪನ್ನ ಪರಿಕಲ್ಪನೆ. ಇದು ನೇರ ಲೆಕ್ಕಪತ್ರ, ಜಿಎಸ್‌ಟಿ ಸಲ್ಲಿಕೆ ಅಥವಾ ಹಣಕಾಸು ಸಲಹಾ ವ್ಯವಸ್ಥೆಯಲ್ಲ.',
    invoice: 'ರಾಜ್ಯದೊಳಗಿನ ಕಾಲ್ಪನಿಕ ಖರೀದಿ ಉದಾಹರಣೆ', supplier: 'Example Supplies',
    invoiceFields: ['ಸರಕುಪಟ್ಟಿ ಸಂಖ್ಯೆ', 'ಪೂರೈಕೆದಾರ', 'ಉಪಕರಣಗಳು', 'ಪರಿಕರಗಳು', 'ತೆರಿಗೆಗೆ ಒಳಪಡುವ ಮೌಲ್ಯ', 'ಉದಾಹರಣೆಯ ಸಿಜಿಎಸ್‌ಟಿ 9%', 'ಉದಾಹರಣೆಯ ಎಸ್‌ಜಿಎಸ್‌ಟಿ 9%', 'ನಿರೀಕ್ಷಿತ ಒಟ್ಟು', 'ಬಿಲ್‌ನ ಒಟ್ಟು'],
    stages: ['ಸೆರೆಹಿಡಿತ', 'ಮಾಹಿತಿ ಹೊರತೆಗೆಯುವಿಕೆ', 'ಪರಿಶೀಲನೆ', 'ಅನುಮೋದನೆ', 'ವಿಶ್ಲೇಷಣೆ', 'ಜಿಎಸ್‌ಟಿ', 'ಹಣಕಾಸು', 'ಒಳನೋಟಗಳು'],
    reset: 'ಮಾದರಿ ಮರುಹೊಂದಿಸಿ', next: 'ಮುಂದಿನ ಹಂತ', replay: 'ಮತ್ತೊಮ್ಮೆ ಪ್ರಾರಂಭಿಸಿ', progress: 'ಕಾರ್ಯವಿಧಾನದ ಹಂತಗಳು',
    stageTitles: ['ದಾಖಲೆಯನ್ನು ಸೆರೆಹಿಡಿಯಲಾಗಿದೆ.', 'ರಚನಾತ್ಮಕ ಮಾಹಿತಿ ಹೊರತೆಗೆಯುವಿಕೆ', 'ಬಿಲ್‌ನಲ್ಲಿ ವ್ಯತ್ಯಾಸ ಕಂಡುಬಂದಿದೆ.', 'ಮಾನವ ಪರಿಶೀಲನೆ ಅಗತ್ಯ.', 'ಖರೀದಿ ವಿಶ್ಲೇಷಣೆ', 'ಜಿಎಸ್‌ಟಿ ಹೊಂದಾಣಿಕೆ', 'ಕಾಲ್ಪನಿಕ ಮಾಸಿಕ ಲಾಭ–ನಷ್ಟ', 'ವ್ಯವಹಾರ ಒಳನೋಟ ವರದಿ.'],
    descriptions: [
      'ದಾಖಲೆಯಿಂದ ಮಾಹಿತಿಯನ್ನು ಹೊರತೆಗೆಯಲು ಸಿದ್ಧವಾಗಿದೆ.',
      'ಪರಿಶೀಲನೆಗಾಗಿ ಸೆರೆಹಿಡಿದ ಮಾಹಿತಿಯನ್ನು ವ್ಯವಸ್ಥಿತಗೊಳಿಸಲಾಗಿದೆ.',
      'ಮಾದರಿ ದರದಂತೆ ಜಿಎಸ್‌ಟಿ ಲೆಕ್ಕ ಸರಿಯಾಗಿದೆ. ಬಿಲ್‌ನ ಒಟ್ಟು ಮೊತ್ತದಲ್ಲಿ ವಿವರಿಸಲಾಗದ ವ್ಯತ್ಯಾಸವಿದೆ.',
      'ಅನುಮೋದನೆಗೂ ಮುನ್ನ ವ್ಯತ್ಯಾಸವನ್ನು ಪರಿಹರಿಸಿ. ಬಾಕಿ ದಾಖಲೆಗಳನ್ನು ಅಂತಿಮ ಹಣಕಾಸು ವರದಿಗೆ ಸೇರಿಸಬಾರದು.',
      'ಸರಕುಪಟ್ಟಿ ಪರಿಶೀಲನೆಗೆ ಬಾಕಿಯಿದೆ. ಪರಿಶೀಲಿಸಿದ ಖರೀದಿ ಮೊತ್ತಗಳಲ್ಲಿ ವ್ಯತ್ಯಾಸವನ್ನು ಸೇರಿಸಿಲ್ಲ.',
      'ಪ್ರಸ್ತಾವಿತ ಹೊಂದಾಣಿಕೆ ಸರಕುಪಟ್ಟಿ ದಾಖಲೆಗಳು, ಬಾಹ್ಯ ವಿವರಪಟ್ಟಿಗಳು ಮತ್ತು ಲೆಕ್ಕಪರಿಶೋಧಕರು ಒದಗಿಸಿದ ದಾಖಲೆಗಳನ್ನು ಹೋಲಿಸುತ್ತದೆ. ಇನ್‌ಪುಟ್ ತೆರಿಗೆ ಕ್ರೆಡಿಟ್ ಅರ್ಹತೆಯ ಪರಿಶೀಲನೆ ಅಗತ್ಯ.',
      'ಈ ಪ್ರತ್ಯೇಕ ಕಾಲ್ಪನಿಕ ಅನುಮೋದಿತ ದತ್ತಾಂಶದಲ್ಲಿ ಪರಿಶೀಲನೆಗೆ ಬಾಕಿಯಿರುವ ಮಾದರಿ ಸರಕುಪಟ್ಟಿಯನ್ನು ಸೇರಿಸಿಲ್ಲ.',
      'ಮುಂದೆ ಏನು ಪರಿಶೀಲಿಸಬೇಕು ಎಂಬುದನ್ನು ನಿರ್ಧರಿಸಲು ಈ ಮಾದರಿ ಒಳನೋಟಗಳು ನೆರವಾಗುತ್ತವೆ.',
    ],
    expected: 'ನಿರೀಕ್ಷಿತ', billed: 'ಬಿಲ್ ಮೊತ್ತ', pending: 'ಅನುಮೋದನೆ ಬಾಕಿ', leakage: 'ಸಂಭಾವ್ಯ ಬಿಲ್ಲಿಂಗ್ ನಷ್ಟ',
    gstLabels: ['ದಾಖಲಿಸಿದ ಇನ್‌ಪುಟ್ ಜಿಎಸ್‌ಟಿ', 'ಉದಾಹರಣೆಯ ವಿವರಪಟ್ಟಿ ಜಿಎಸ್‌ಟಿ', 'ಲೆಕ್ಕದ ವ್ಯತ್ಯಾಸ', 'ಸಿಜಿಎಸ್‌ಟಿ', 'ಎಸ್‌ಜಿಎಸ್‌ಟಿ'],
    financeLabels: ['ಆದಾಯ', 'ಮಾರಿದ ಸರಕಿನ ವೆಚ್ಚ', 'ಒಟ್ಟು ಲಾಭ', 'ಕಾರ್ಯಾಚರಣಾ ವೆಚ್ಚ', 'ಕಾರ್ಯಾಚರಣಾ ಲಾಭ', 'ಕಾರ್ಯಾಚರಣಾ ಲಾಭದ ಪ್ರಮಾಣ'],
    insightLabels: ['ಬಿಲ್ಲಿಂಗ್ ಅಪಾಯ', 'ಲಾಭದಾಯಕತೆ', 'ಜಿಎಸ್‌ಟಿ ಹೊಂದಾಣಿಕೆ', 'ಪೂರೈಕೆದಾರರ ವಿಶ್ಲೇಷಣೆ'],
    insightNotes: ['ಬಾಕಿ ವ್ಯತ್ಯಾಸವನ್ನು ಪರಿಶೀಲಿಸಿ', 'ಉದಾಹರಣೆಯ ಕಾರ್ಯಾಚರಣಾ ಲಾಭದ ಪ್ರಮಾಣ', 'ವಿವರಪಟ್ಟಿಯ ಸಾಕ್ಷ್ಯ ಮತ್ತು ಕ್ರೆಡಿಟ್ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ.', 'ಹಿಂದಿನ ಪೂರೈಕೆದಾರರ ಖರೀದಿ ದರಗಳನ್ನು ಹೋಲಿಸಿ.'],
    capabilities: [
      ['ದಾಖಲೆ ವಿಶ್ಲೇಷಣೆ', 'ಸರಕುಪಟ್ಟಿ, ರಸೀದಿ ಮತ್ತು ವ್ಯವಹಾರ ದಾಖಲೆಗಳನ್ನು ಡಿಜಿಟಲೀಕರಿಸಿ, ರಚನಾತ್ಮಕ ಮಾಹಿತಿಯನ್ನು ಹೊರತೆಗೆಯಿರಿ.'],
      ['ಪರಿಶೀಲನೆ', 'ವ್ಯತ್ಯಾಸ, ನಕಲು ದಾಖಲೆ, ಅಸಂಗತಿ ಮತ್ತು ಬಿಲ್ಲಿಂಗ್ ದೋಷಗಳನ್ನು ಗುರುತಿಸಿ.'],
      ['ಕಾರ್ಯವಿಧಾನ', 'ಮಾನವ ಪರಿಶೀಲನೆ, ಅನುಮೋದನೆ ಮತ್ತು ವಿನಾಯಿತಿಗಳನ್ನು ಒಂದೇ ಕ್ರಮದಲ್ಲಿ ನಿರ್ವಹಿಸಿ.'],
      ['ಹಣಕಾಸು ವಿಶ್ಲೇಷಣೆ', 'ಖರೀದಿ, ಮಾರಾಟ, ವೆಚ್ಚ, ಒಟ್ಟು ಮತ್ತು ಕಾರ್ಯಾಚರಣಾ ಲಾಭ, ಕಾರ್ಯಕ್ಷಮತೆ ಮತ್ತು ನಗದು ಹರಿವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.'],
      ['ಜಿಎಸ್‌ಟಿ ವಿಶ್ಲೇಷಣೆ', 'ಇನ್‌ಪುಟ್ ಹಾಗೂ ಔಟ್‌ಪುಟ್ ಜಿಎಸ್‌ಟಿ, ಸಿಜಿಎಸ್‌ಟಿ, ಎಸ್‌ಜಿಎಸ್‌ಟಿ ಮತ್ತು ಐಜಿಎಸ್‌ಟಿ ಲೆಕ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ, ಬಾಹ್ಯ ಮತ್ತು ಲೆಕ್ಕಪರಿಶೋಧಕರ ದಾಖಲೆಗಳೊಂದಿಗೆ ಹೊಂದಿಸಿ.'],
      ['ಪೂರೈಕೆದಾರರ ವಿಶ್ಲೇಷಣೆ', 'ಪೂರೈಕೆದಾರರ ಬೆಲೆ, ಖರೀದಿ ಪ್ರವೃತ್ತಿ ಮತ್ತು ಅಸಾಮಾನ್ಯ ವೆಚ್ಚ ಹೋಲಿಸಿ.'],
      ['ದಾಸ್ತಾನು ವಿಶ್ಲೇಷಣೆ', 'ದಾಸ್ತಾನಿನ ಮೌಲ್ಯ ಮತ್ತು ಮಾರಿದ ಸರಕಿನ ವೆಚ್ಚವನ್ನು ಹಣಕಾಸು ವಿಶ್ಲೇಷಣೆಯೊಂದಿಗೆ ಜೋಡಿಸಿ.'],
      ['ಪರಿಶೀಲನಾ ಒಳನೋಟ', 'ಅಪಾಯ, ಸಂಭಾವ್ಯ ವೆಚ್ಚ ನಷ್ಟ ಮತ್ತು ವೃತ್ತಿಪರ ಪರಿಶೀಲನೆಗೆ ಪ್ರಶ್ನೆಗಳನ್ನು ಗುರುತಿಸಿ.'],
    ],
    modulesTitle: 'ಯೋಜಿತ ಉತ್ಪನ್ನ ಘಟಕಗಳು',
    modules: ['ನಿಯಂತ್ರಣ ಫಲಕ', 'ಎಐ ಸ್ಕ್ಯಾನರ್', 'ಪರಿಶೀಲನೆ', 'ಪರಿಶೀಲನೆ ಮತ್ತು ಅನುಮೋದನೆ', 'ದಾಖಲೆ ಸಂಗ್ರಹ', 'ವ್ಯವಹಾರ ಸೂಚಿ', 'ವ್ಯವಹಾರ ಒಳನೋಟ', 'ರಫ್ತು ಕೇಂದ್ರ'],
  },
};
