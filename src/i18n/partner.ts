import type { Locale } from './routes';

type Perspective = { label: string; title: string; points: string[] };
type PartnerCopy = {
  label: string; approach: string; ambition: string; nodes: readonly (readonly [string, string])[];
  audience: string; perspectives: Perspective[]; verixaMission: string; docmintMission: string;
  replay: string; verixaLine: string; docmintLine: string;
  paidOnly: string; sendHelp: string; draftSubject: string;
  experience: string; experienceValue: string;
};

export const partnerCopy: Record<Locale, PartnerCopy> = {
  en: {
    label: 'Technology Partner',
    approach: 'My approach combines design, engineering and business thinking. I believe technology should not simply look impressive — it should solve problems, simplify operations and create lasting value.',
    ambition: 'Beyond client projects, I\'m developing independent technology products focused on business intelligence, automation and smarter decision-making.',
    nodes: [
      ['Strategy', 'Understand the business problem and agree on opportunities, constraints and a useful definition of success.'],
      ['Design', 'Turn priorities into premium digital experiences that give people a clear path through the product.'],
      ['Engineering', 'Build accessible websites and maintainable software, then verify the essential journeys before launch.'],
      ['Intelligence', 'Use AI and workflow automation where they remove repeated work and leave room for human judgment.'],
    ],
    audience: 'One platform. Three perspectives.',
    perspectives: [
      { label: 'Seller', title: 'Sell with greater confidence.', points: ['Reduce repetitive inspections and paperwork with consistent digital reports.', 'Track devices, inventory, pricing, profitability, customers and warranties.', 'Support in-store and online sales and share authorized evidence with remote buyers.'] },
      { label: 'Buyer', title: 'Know what you’re buying.', points: ['Review device condition, hardware health and specifications before purchasing.', 'Access digital reports, check them by QR and understand warranty terms.', 'Get clearer evidence when buying remotely.'] },
      { label: 'Technician', title: 'Inspect smarter. Work efficiently.', points: ['Streamline diagnostics with standardized inspection steps.', 'Record hardware findings and surface potential component and system issues consistently.', 'Reduce repeated work and communicate findings clearly to sellers.'] },
    ],
    verixaMission: 'Device intelligence and retail technology for refurbished electronics. The goal is to make inspections repeatable, improve operational visibility and give buyers clearer evidence of device condition.',
    docmintMission: 'AI-powered document, business, financial and GST intelligence. The proposed platform turns everyday documents into structured records, review workflows and insights for business owners and their accountants.',
    replay: 'Replay logo animation', verixaLine: 'Intelligence behind every device.', docmintLine: 'From documents to decisions.',
    paidOnly: 'For clients and paid project enquiries only.',
    sendHelp: 'Review the prepared draft, open it in your email application, then send it yourself. You can also copy the draft.',
    draftSubject: 'Paid project enquiry',
    experience: 'Digital product experiences', experienceValue: 'Design and build interactive product interfaces that make complex tasks easier to learn, complete and verify.',
  },
  kn: {
    label: 'ತಂತ್ರಜ್ಞಾನ ಪಾಲುದಾರ',
    approach: 'ನನ್ನ ಕಾರ್ಯವಿಧಾನದಲ್ಲಿ ವಿನ್ಯಾಸ, ಎಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ವ್ಯವಹಾರ ದೃಷ್ಟಿಕೋನ ಒಟ್ಟಾಗುತ್ತವೆ. ತಂತ್ರಜ್ಞಾನವು ನೋಡಲು ಆಕರ್ಷಕವಾಗಿರುವುದರ ಜೊತೆಗೆ ಸಮಸ್ಯೆಗಳನ್ನು ಪರಿಹರಿಸಬೇಕು, ಕಾರ್ಯಾಚರಣೆಗಳನ್ನು ಸರಳಗೊಳಿಸಬೇಕು ಮತ್ತು ದೀರ್ಘಕಾಲೀನ ಮೌಲ್ಯವನ್ನು ಸೃಷ್ಟಿಸಬೇಕು ಎಂಬುದು ನನ್ನ ನಂಬಿಕೆ.',
    ambition: 'ಗ್ರಾಹಕರ ಯೋಜನೆಗಳ ಜೊತೆಗೆ, ವ್ಯವಹಾರ ವಿಶ್ಲೇಷಣೆ, ಸ್ವಯಂಚಾಲನೆ ಮತ್ತು ಹೆಚ್ಚು ಸಮರ್ಥ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ನೆರವಾಗುವ ಸ್ವತಂತ್ರ ತಂತ್ರಜ್ಞಾನ ಉತ್ಪನ್ನಗಳನ್ನು ಅಭಿವೃದ್ಧಿಪಡಿಸುತ್ತಿದ್ದೇನೆ.',
    nodes: [
      ['ಕಾರ್ಯತಂತ್ರ', 'ವ್ಯವಹಾರದ ಸಮಸ್ಯೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡು ಅವಕಾಶಗಳು, ಮಿತಿಗಳು ಮತ್ತು ಯಶಸ್ಸಿನ ಮಾನದಂಡಗಳನ್ನು ನಿರ್ಧರಿಸುವುದು.'],
      ['ವಿನ್ಯಾಸ', 'ಬಳಕೆದಾರರಿಗೆ ಸ್ಪಷ್ಟ ದಾರಿ ತೋರಿಸುವ ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಡಿಜಿಟಲ್ ಅನುಭವಗಳನ್ನು ರೂಪಿಸುವುದು.'],
      ['ಎಂಜಿನಿಯರಿಂಗ್', 'ಪ್ರವೇಶಸಾಧ್ಯ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಮತ್ತು ನಿರ್ವಹಿಸಲು ಸುಲಭವಾದ ಸಾಫ್ಟ್‌ವೇರ್ ನಿರ್ಮಿಸಿ, ಬಿಡುಗಡೆಗೂ ಮುನ್ನ ಮುಖ್ಯ ಕಾರ್ಯಗಳನ್ನು ಪರಿಶೀಲಿಸುವುದು.'],
      ['ಬುದ್ಧಿಮತ್ತೆ', 'ಪುನರಾವರ್ತಿತ ಕೆಲಸವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಎಐ ಮತ್ತು ಸ್ವಯಂಚಾಲನೆ ಬಳಸುವುದು. ನಿರ್ಧಾರಗಳಿಗೆ ಮಾನವ ಪರಿಶೀಲನೆಗೆ ಅವಕಾಶ ನೀಡುವುದು.'],
    ],
    audience: 'ಒಂದು ವೇದಿಕೆ. ಮೂರು ದೃಷ್ಟಿಕೋನಗಳು.',
    perspectives: [
      { label: 'ಮಾರಾಟಗಾರ', title: 'ಹೆಚ್ಚಿನ ವಿಶ್ವಾಸದಿಂದ ಮಾರಾಟ ಮಾಡಿ.', points: ['ಏಕರೂಪದ ಡಿಜಿಟಲ್ ವರದಿಗಳ ಮೂಲಕ ಪುನರಾವರ್ತಿತ ತಪಾಸಣೆ ಮತ್ತು ದಾಖಲಾತಿಯನ್ನು ಕಡಿಮೆ ಮಾಡಿ.', 'ಸಾಧನಗಳು, ದಾಸ್ತಾನು, ಬೆಲೆ, ಲಾಭದಾಯಕತೆ, ಗ್ರಾಹಕರು ಮತ್ತು ವಾರಂಟಿಗಳನ್ನು ಗಮನಿಸಿ.', 'ಅಂಗಡಿ ಮತ್ತು ಆನ್‌ಲೈನ್ ಮಾರಾಟಕ್ಕೆ ಬೆಂಬಲ ನೀಡಿ, ಅನುಮತಿಯೊಂದಿಗೆ ದೂರದ ಖರೀದಿದಾರರಿಗೆ ಸಾಕ್ಷ್ಯ ಹಂಚಿ.'] },
      { label: 'ಖರೀದಿದಾರ', title: 'ಖರೀದಿಸುವ ಸಾಧನದ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.', points: ['ಖರೀದಿಗೂ ಮುನ್ನ ಸಾಧನದ ಸ್ಥಿತಿ, ಹಾರ್ಡ್‌ವೇರ್ ಆರೋಗ್ಯ ಮತ್ತು ವಿಶೇಷಣಗಳನ್ನು ನೋಡಿ.', 'ಡಿಜಿಟಲ್ ವರದಿಗಳನ್ನು ಪಡೆದು ಕ್ಯೂಆರ್ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ, ವಾರಂಟಿ ಷರತ್ತುಗಳನ್ನು ತಿಳಿಯಿರಿ.', 'ದೂರದಿಂದ ಖರೀದಿಸುವಾಗ ಸ್ಪಷ್ಟವಾದ ಸಾಕ್ಷ್ಯ ಪಡೆಯಿರಿ.'] },
      { label: 'ತಂತ್ರಜ್ಞ', title: 'ತಪಾಸಣೆಯನ್ನು ಸರಳಗೊಳಿಸಿ.', points: ['ಏಕರೂಪದ ಹಂತಗಳಿಂದ ಹಾರ್ಡ್‌ವೇರ್ ತಪಾಸಣೆಯನ್ನು ಸುಗಮಗೊಳಿಸಿ.', 'ತಾಂತ್ರಿಕ ಫಲಿತಾಂಶಗಳನ್ನು ಸ್ಥಿರವಾಗಿ ದಾಖಲಿಸಿ ಮತ್ತು ಸಂಭಾವ್ಯ ದೋಷಗಳನ್ನು ಗುರುತಿಸಿ.', 'ಪುನರಾವರ್ತಿತ ಕೆಲಸ ಕಡಿಮೆ ಮಾಡಿ ಮತ್ತು ಫಲಿತಾಂಶಗಳನ್ನು ಮಾರಾಟಗಾರರಿಗೆ ಸ್ಪಷ್ಟವಾಗಿ ತಿಳಿಸಿ.'] },
    ],
    verixaMission: 'ನವೀಕರಿಸಿದ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಧನಗಳಿಗಾಗಿ ಸಾಧನ ಬುದ್ಧಿಮತ್ತೆ ಮತ್ತು ಚಿಲ್ಲರೆ ತಂತ್ರಜ್ಞಾನ. ತಪಾಸಣೆಯನ್ನು ಏಕರೂಪಗೊಳಿಸಿ, ವ್ಯವಹಾರದ ಮಾಹಿತಿ ಸ್ಪಷ್ಟಪಡಿಸಿ, ಖರೀದಿದಾರರಿಗೆ ಸಾಧನದ ಸ್ಥಿತಿಯ ಸಾಕ್ಷ್ಯ ನೀಡುವುದು ಇದರ ಗುರಿ.',
    docmintMission: 'ಎಐ ಆಧಾರಿತ ದಾಖಲೆ, ವ್ಯವಹಾರ, ಹಣಕಾಸು ಮತ್ತು ಜಿಎಸ್‌ಟಿ ವಿಶ್ಲೇಷಣೆ. ದಿನನಿತ್ಯದ ದಾಖಲೆಗಳಿಂದ ರಚನಾತ್ಮಕ ಮಾಹಿತಿ, ಪರಿಶೀಲನಾ ಕಾರ್ಯವಿಧಾನ ಮತ್ತು ವ್ಯವಹಾರ ಮಾಲೀಕರು ಹಾಗೂ ಲೆಕ್ಕಪರಿಶೋಧಕರಿಗೆ ಒಳನೋಟ ಒದಗಿಸುವ ಪ್ರಸ್ತಾವಿತ ವೇದಿಕೆ.',
    replay: 'ಲೋಗೋ ಅನಿಮೇಷನ್ ಮತ್ತೆ ನೋಡಿ', verixaLine: 'ಪ್ರತಿ ಸಾಧನದ ಹಿಂದಿನ ಬುದ್ಧಿಮತ್ತೆ.', docmintLine: 'ದಾಖಲೆಗಳಿಂದ ನಿರ್ಧಾರಗಳವರೆಗೆ.',
    paidOnly: 'ಗ್ರಾಹಕರು ಮತ್ತು ಪಾವತಿ ಆಧಾರಿತ ಯೋಜನೆಗಳ ವಿಚಾರಣೆಗಳಿಗೆ ಮಾತ್ರ.',
    sendHelp: 'ಸಿದ್ಧಪಡಿಸಿದ ಕರಡನ್ನು ಪರಿಶೀಲಿಸಿ, ನಿಮ್ಮ ಇಮೇಲ್ ಆಪ್‌ನಲ್ಲಿ ತೆರೆದು ನೀವೇ ಕಳುಹಿಸಿ. ಕರಡನ್ನು ನಕಲಿಸುವ ಆಯ್ಕೆಯೂ ಇದೆ.',
    draftSubject: 'ಪಾವತಿ ಆಧಾರಿತ ಯೋಜನೆಯ ವಿಚಾರಣೆ',
    experience: 'ಡಿಜಿಟಲ್ ಉತ್ಪನ್ನ ಅನುಭವಗಳು', experienceValue: 'ಸಂಕೀರ್ಣ ಕೆಲಸಗಳನ್ನು ಕಲಿಯಲು, ಪೂರ್ಣಗೊಳಿಸಲು ಮತ್ತು ಪರಿಶೀಲಿಸಲು ಸುಲಭವಾಗುವ ಸಂವಾದಾತ್ಮಕ ಉತ್ಪನ್ನ ಇಂಟರ್‌ಫೇಸ್‌ಗಳನ್ನು ರೂಪಿಸುವುದು.',
  },
};
