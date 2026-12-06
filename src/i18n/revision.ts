import type { Locale } from './routes';

interface RevisionCopy {
  intro: string; tools: string[];
  services: { problem: string; value: string }[];
  frame: string; roadmap: string; assembly: string; add: string; reset: string; sound: string;
  verixa: { title: string; body: string }[];
  docmint: { title: string; body: string }[];
  stages: { title: string; value: string; output: string }[];
  outcome: string; deliverable: string;
  fields: string[]; categories: string[]; budgets: string[]; timelines: string[];
  choose: string; draft: string; privacy: string;
}

export const revision: Record<Locale, RevisionCopy> = {
  en: {
    intro: 'My goal is to make capable web technology practical for businesses that need to sell, make decisions and handle daily operations. I start with the people doing the work, then build an accessible system your team can understand and maintain.',
    tools: ['Business websites', 'AI automation', 'Custom software'],
    services: [
      { problem: 'Prospects struggle to understand the offer or take the next step.', value: 'Clarify your services, build trust with relevant proof, and give interested visitors a direct path to enquire.' },
      { problem: 'Teams retype the same information and chase exceptions across tools.', value: 'Extract and route information automatically, with clear review points wherever judgment matters.' },
      { problem: 'Spreadsheets and disconnected systems make everyday decisions harder.', value: 'Build tools around your actual workflow, with a shared view of tasks, records and approvals.' },
    ],
    frame: 'Interactive concept illustration', roadmap: 'Product roadmap · capabilities in development',
    assembly: 'Assemble an inspection report', add: 'Add to report', reset: 'Clear report', sound: 'Interface sound',
    verixa: [
      { title: 'Inspect the device', body: 'The proposed one-click laptop diagnostic combines hardware inspection and health assessment to give sellers a repeatable way to document refurbished stock.' },
      { title: 'Publish evidence', body: 'A digital inspection report and QR verification would help buyers check the condition behind a listing. Authorized remote evidence could document an inspection with the owner’s consent.' },
      { title: 'Manage the sale', body: 'The roadmap includes inventory, pricing and profitability, plus customer records and warranty management for both in-store and online sellers.' },
    ],
    docmint: [
      { title: 'Capture invoices and receipts', body: 'Digitize documents and extract key fields into structured records, ready for review.' },
      { title: 'Verify the bill', body: 'Flag duplicates, discrepancies and billing mismatches. Route exceptions to the person responsible for approval.' },
      { title: 'Understand spend', body: 'Use approved records to analyze expenses and compare supplier pricing over time.' },
    ],
    stages: [
      { title: 'Brief', value: 'Align the work with the business problem and agree what success looks like.', output: 'Agreed scope, priorities and success criteria.' },
      { title: 'Design', value: 'Make the experience concrete before engineering starts.', output: 'Responsive layouts, content hierarchy and interaction decisions.' },
      { title: 'Build', value: 'Review working slices early while changes are still manageable.', output: 'A working implementation with reusable components.' },
      { title: 'Verify', value: 'Check that real people can use the essential journeys.', output: 'Accessibility, performance and functional test evidence.' },
      { title: 'Ship', value: 'Give the owner control and a clear way to operate the site.', output: 'Launch checks, handover and a rollback plan.' },
    ],
    outcome: 'Business value', deliverable: 'Deliverable',
    fields: ['Name', 'Organization', 'Email', 'Project category', 'Project requirements', 'Budget range', 'Timeline'],
    categories: ['Business website', 'AI automation', 'Custom software', 'Other'],
    budgets: ['Under ₹25,000', '₹25,000–₹50,000', '₹50,000–₹1,00,000', 'Above ₹1,00,000', 'Help me estimate'],
    timelines: ['Within a month', '1–3 months', 'More than 3 months', 'Flexible'],
    choose: 'Select an option', draft: 'Open email draft', privacy: 'Your details stay in this browser until you copy the draft or open your email app. Review the message before sending.',
  },
  kn: {
    intro: 'ಮಾರಾಟ, ನಿರ್ಧಾರ ಮತ್ತು ದಿನನಿತ್ಯದ ಕೆಲಸಗಳಿಗೆ ಬಳಸಬಹುದಾದ ವೆಬ್ ತಂತ್ರಜ್ಞಾನ ರೂಪಿಸುವುದು ನನ್ನ ಗುರಿ. ಮೊದಲು ಕೆಲಸ ಮಾಡುವವರ ಅಗತ್ಯಗಳನ್ನು ತಿಳಿದುಕೊಂಡು, ತಂಡಕ್ಕೆ ಅರ್ಥವಾಗುವ ಮತ್ತು ನಿರ್ವಹಿಸಲು ಸಾಧ್ಯವಾಗುವ ವ್ಯವಸ್ಥೆ ನಿರ್ಮಿಸುತ್ತೇನೆ.',
    tools: ['ವ್ಯವಹಾರ ವೆಬ್‌ಸೈಟ್‌ಗಳು', 'ಎಐ ಸ್ವಯಂಚಾಲನೆ', 'ಕಸ್ಟಮ್ ಸಾಫ್ಟ್‌ವೇರ್'],
    services: [
      { problem: 'ಗ್ರಾಹಕರಿಗೆ ನಿಮ್ಮ ಕೊಡುಗೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಅಥವಾ ಮುಂದಿನ ಹೆಜ್ಜೆ ಇಡಲು ಕಷ್ಟವಾಗುತ್ತದೆ.', value: 'ನಿಮ್ಮ ಸೇವೆ ಮತ್ತು ಕೆಲಸದ ಸಾಕ್ಷ್ಯವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತೋರಿಸಿ, ಆಸಕ್ತ ಗ್ರಾಹಕರಿಗೆ ವಿಚಾರಿಸುವ ನೇರ ಮಾರ್ಗ ನೀಡಿ.' },
      { problem: 'ತಂಡಗಳು ಒಂದೇ ಮಾಹಿತಿಯನ್ನು ಪುನಃ ನಮೂದಿಸುತ್ತವೆ ಮತ್ತು ಹಲವು ಸಾಧನಗಳಲ್ಲಿ ಸಮಸ್ಯೆಗಳನ್ನು ಹುಡುಕುತ್ತವೆ.', value: 'ಮಾಹಿತಿಯನ್ನು ಸ್ವಯಂ ಹೊರತೆಗೆದು ಸೂಕ್ತ ಕಡೆಗೆ ಕಳುಹಿಸಿ. ನಿರ್ಧಾರ ಬೇಕಾದ ಹಂತದಲ್ಲಿ ಮಾನವ ಪರಿಶೀಲನೆ ಇರಲಿ.' },
      { problem: 'ಪ್ರತ್ಯೇಕ ಸ್ಪ್ರೆಡ್‌ಶೀಟ್‌ಗಳು ಮತ್ತು ವ್ಯವಸ್ಥೆಗಳು ದಿನನಿತ್ಯದ ನಿರ್ಧಾರಗಳನ್ನು ಕಷ್ಟಪಡಿಸುತ್ತವೆ.', value: 'ಕೆಲಸಗಳು, ದಾಖಲೆಗಳು ಮತ್ತು ಅನುಮೋದನೆಗಳನ್ನು ಒಟ್ಟಿಗೆ ತೋರಿಸುವ ಸಾಧನವನ್ನು ನಿಮ್ಮ ಕಾರ್ಯವಿಧಾನಕ್ಕೆ ತಕ್ಕಂತೆ ನಿರ್ಮಿಸಿ.' },
    ],
    frame: 'ಸಂವಾದಾತ್ಮಕ ಪರಿಕಲ್ಪನೆಯ ಚಿತ್ರಣ', roadmap: 'ಉತ್ಪನ್ನದ ಯೋಜನೆ · ಅಭಿವೃದ್ಧಿ ಹಂತದ ಸಾಮರ್ಥ್ಯಗಳು',
    assembly: 'ತಪಾಸಣಾ ವರದಿಯನ್ನು ರಚಿಸಿ', add: 'ವರದಿಗೆ ಸೇರಿಸಿ', reset: 'ವರದಿ ತೆರವುಗೊಳಿಸಿ', sound: 'ಇಂಟರ್‌ಫೇಸ್ ಧ್ವನಿ',
    verixa: [
      { title: 'ಸಾಧನವನ್ನು ಪರಿಶೀಲಿಸಿ', body: 'ಯೋಜಿತ ಒಂದು-ಕ್ಲಿಕ್ ಲ್ಯಾಪ್‌ಟಾಪ್ ತಪಾಸಣೆಯು ಹಾರ್ಡ್‌ವೇರ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಸಾಧನದ ಸ್ಥಿತಿ ಮೌಲ್ಯಮಾಪನವನ್ನು ಒಟ್ಟುಗೂಡಿಸುತ್ತದೆ.' },
      { title: 'ಸಾಕ್ಷ್ಯವನ್ನು ಪ್ರಕಟಿಸಿ', body: 'ಡಿಜಿಟಲ್ ತಪಾಸಣಾ ವರದಿ ಮತ್ತು ಕ್ಯೂಆರ್ ಪರಿಶೀಲನೆಯಿಂದ ಗ್ರಾಹಕರು ಪಟ್ಟಿಯಲ್ಲಿರುವ ಸಾಧನದ ಸ್ಥಿತಿಯನ್ನು ತಿಳಿಯಬಹುದು. ಮಾಲೀಕರ ಅನುಮತಿಯೊಂದಿಗೆ ದೂರಸ್ಥ ತಪಾಸಣೆಯ ಸಾಕ್ಷ್ಯವನ್ನು ದಾಖಲಿಸುವುದು ಯೋಜಿತವಾಗಿದೆ.' },
      { title: 'ಮಾರಾಟವನ್ನು ನಿರ್ವಹಿಸಿ', body: 'ದಾಸ್ತಾನು, ಬೆಲೆ, ಲಾಭದಾಯಕತೆ, ಗ್ರಾಹಕ ದಾಖಲೆಗಳು ಮತ್ತು ವಾರಂಟಿ ನಿರ್ವಹಣೆ ಅಂಗಡಿ ಮತ್ತು ಆನ್‌ಲೈನ್ ಮಾರಾಟಗಾರರಿಗೆ ಯೋಜಿತವಾಗಿವೆ.' },
    ],
    docmint: [
      { title: 'ಸರಕುಪಟ್ಟಿ ಮತ್ತು ರಸೀದಿಗಳನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ', body: 'ದಾಖಲೆಗಳನ್ನು ಡಿಜಿಟಲೀಕರಿಸಿ, ಪ್ರಮುಖ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲನೆಗೆ ಸಿದ್ಧವಾದ ರಚನಾತ್ಮಕ ದಾಖಲೆಗಳಾಗಿ ಹೊರತೆಗೆಯಿರಿ.' },
      { title: 'ಬಿಲ್ ಪರಿಶೀಲಿಸಿ', body: 'ನಕಲು ದಾಖಲೆ, ವ್ಯತ್ಯಾಸ ಮತ್ತು ಬಿಲ್ ಹೊಂದಾಣಿಕೆಯ ಸಮಸ್ಯೆಗಳನ್ನು ಗುರುತಿಸಿ. ವಿನಾಯಿತಿಗಳನ್ನು ಅನುಮೋದನೆಗೆ ಕಳುಹಿಸಿ.' },
      { title: 'ವೆಚ್ಚವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ', body: 'ಅನುಮೋದಿತ ದಾಖಲೆಗಳಿಂದ ವೆಚ್ಚ ವಿಶ್ಲೇಷಿಸಿ ಮತ್ತು ಕಾಲಾವಧಿಯಂತೆ ಪೂರೈಕೆದಾರರ ಬೆಲೆ ಹೋಲಿಸಿ.' },
    ],
    stages: [
      { title: 'ಸಂಕ್ಷಿಪ್ತ ವಿವರ', value: 'ವ್ಯವಹಾರದ ಸಮಸ್ಯೆ ಮತ್ತು ಯಶಸ್ಸಿನ ಅರ್ಥವನ್ನು ಒಟ್ಟಿಗೆ ನಿರ್ಧರಿಸಿ.', output: 'ಒಪ್ಪಿದ ವ್ಯಾಪ್ತಿ, ಆದ್ಯತೆಗಳು ಮತ್ತು ಯಶಸ್ಸಿನ ಮಾನದಂಡಗಳು.' },
      { title: 'ವಿನ್ಯಾಸ', value: 'ಅಭಿವೃದ್ಧಿಗೆ ಮುನ್ನ ಅನುಭವ ಹೇಗಿರುತ್ತದೆ ಎಂಬುದನ್ನು ಸ್ಪಷ್ಟಪಡಿಸಿ.', output: 'ಪ್ರತಿಕ್ರಿಯಾಶೀಲ ವಿನ್ಯಾಸ, ವಿಷಯದ ಕ್ರಮ ಮತ್ತು ಸಂವಹನದ ನಿರ್ಧಾರಗಳು.' },
      { title: 'ನಿರ್ಮಾಣ', value: 'ಬದಲಾವಣೆ ಸುಲಭವಾಗಿರುವಾಗಲೇ ಕೆಲಸ ಮಾಡುವ ಭಾಗಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.', output: 'ಮರುಬಳಕೆಯ ಘಟಕಗಳಿರುವ ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಅನುಷ್ಠಾನ.' },
      { title: 'ಪರಿಶೀಲನೆ', value: 'ಬಳಕೆದಾರರು ಅಗತ್ಯ ಕೆಲಸಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಬಹುದೇ ಎಂದು ಪರೀಕ್ಷಿಸಿ.', output: 'ಪ್ರವೇಶಸಾಧ್ಯತೆ, ಕಾರ್ಯಕ್ಷಮತೆ ಮತ್ತು ಬಳಕೆಯ ಪರೀಕ್ಷಾ ಸಾಕ್ಷ್ಯ.' },
      { title: 'ಬಿಡುಗಡೆ', value: 'ಮಾಲೀಕರಿಗೆ ನಿಯಂತ್ರಣ ಮತ್ತು ನಿರ್ವಹಣೆಯ ಸ್ಪಷ್ಟ ವಿಧಾನ ನೀಡಿ.', output: 'ಬಿಡುಗಡೆ ಪರಿಶೀಲನೆ, ಹಸ್ತಾಂತರ ಮತ್ತು ಹಿಂದಿರುಗುವ ಯೋಜನೆ.' },
    ],
    outcome: 'ವ್ಯವಹಾರದ ಮೌಲ್ಯ', deliverable: 'ಫಲಿತಾಂಶ',
    fields: ['ಹೆಸರು', 'ಸಂಸ್ಥೆ', 'ಇಮೇಲ್', 'ಯೋಜನೆಯ ವರ್ಗ', 'ಯೋಜನೆಯ ಅಗತ್ಯಗಳು', 'ಬಜೆಟ್ ಮಿತಿ', 'ಸಮಯ'],
    categories: ['ವ್ಯವಹಾರ ವೆಬ್‌ಸೈಟ್', 'ಎಐ ಸ್ವಯಂಚಾಲನೆ', 'ಕಸ್ಟಮ್ ಸಾಫ್ಟ್‌ವೇರ್', 'ಇತರೆ'],
    budgets: ['₹25,000 ಕ್ಕಿಂತ ಕಡಿಮೆ', '₹25,000–₹50,000', '₹50,000–₹1,00,000', '₹1,00,000 ಕ್ಕಿಂತ ಹೆಚ್ಚು', 'ಅಂದಾಜು ಬೇಕು'],
    timelines: ['ಒಂದು ತಿಂಗಳೊಳಗೆ', '1–3 ತಿಂಗಳು', '3 ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚು', 'ಹೊಂದಿಕೊಳ್ಳಬಹುದು'],
    choose: 'ಆಯ್ಕೆಮಾಡಿ', draft: 'ಇಮೇಲ್ ಕರಡು ತೆರೆಯಿರಿ', privacy: 'ಕರಡನ್ನು ನಕಲಿಸುವವರೆಗೆ ಅಥವಾ ಇಮೇಲ್ ಆಪ್ ತೆರೆಯುವವರೆಗೆ ವಿವರಗಳು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿರುತ್ತವೆ. ಕಳುಹಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ.',
  },
};
