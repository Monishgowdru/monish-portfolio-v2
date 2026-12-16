import type { Locale } from './routes';

type Entry = { title: string; description: string };
type HomeCopy = {
  menu: string; work: string; services: string; process: string; about: string; contact: string;
  location: string; heroLead: string; heroEmphasis: string; description: string; workAction: string;
  introHeading: string; intro: string; introAmbition: string;
  workHeading: string; projectStatus: string; projects: [string, string];
  serviceHeading: string; serviceItems: Entry[];
  capabilityLabel: string; capabilityHeading: string; capabilities: string[];
  processHeading: string; steps: Entry[];
  contactHeading: string; contactDetail: string; github: string; footer: string;
};

export const homeCopy = {
  en: {
    menu: 'Menu', work: 'Work', services: 'Services', process: 'Process', about: 'About', contact: 'Enquire',
    location: 'Bengaluru, India',
    heroLead: 'Building digital experiences', heroEmphasis: 'that mean business.',
    description: 'I design and build premium websites, intelligent workflows and custom software that turn business ideas into practical digital experiences.',
    workAction: 'Explore the work',
    introHeading: 'A technology partner for what comes next.',
    intro: 'I\'m Monish MS, an independent developer and technology partner based in Bengaluru, India. I build business websites, intelligent automation systems and custom software with a focus on practical solutions and meaningful digital experiences.',
    introAmbition: 'I want to build accessible, dependable systems and work with teams who care about what happens after launch.',
    workHeading: 'Selected work', projectStatus: 'In development',
    projects: [
      'A device intelligence and retail technology platform for refurbished electronics.',
      'An AI-powered document and business intelligence platform focused on extraction, verification, automation and financial analysis.',
    ],
    serviceHeading: 'Websites, AI automation and custom software.',
    serviceItems: [
      { title: 'Business websites', description: 'Fast, accessible websites that explain your offer clearly and give customers a direct way to enquire.' },
      { title: 'AI automation', description: 'Document and operational workflows that reduce repetitive work and give your team clear points for review.' },
      { title: 'Custom software', description: 'Focused internal tools and web applications that support how your business operates.' },
    ],
    capabilityLabel: 'Technical capabilities', capabilityHeading: 'How I build.',
    capabilities: ['Static-first frontend engineering', 'Accessible multilingual interfaces', 'Interactive graphics and motion', 'Document and workflow automation'],
    processHeading: 'From discovery to launch.',
    steps: [
      { title: 'Discovery', description: 'Agree on the business goal, scope and success criteria.' },
      { title: 'Design', description: 'Approve the content hierarchy, responsive layouts and interactions.' },
      { title: 'Build', description: 'Implement the approved design in working slices.' },
      { title: 'Verify', description: 'Check accessibility, performance and essential user journeys.' },
      { title: 'Ship', description: 'Launch, verify the live site and hand over ownership.' },
    ],
    contactHeading: 'Let’s talk about your project.',
    contactDetail: 'For paid projects, prepare a short brief with what you need, your budget range and your target timeline.',
    github: 'View GitHub profile', footer: 'Independent Developer & Technology Partner',
  },
  kn: {
    menu: 'ಮೆನು', work: 'ಕೆಲಸಗಳು', services: 'ಸೇವೆಗಳು', process: 'ಕಾರ್ಯವಿಧಾನ', about: 'ಪರಿಚಯ', contact: 'ವಿಚಾರಣೆ',
    location: 'ಬೆಂಗಳೂರು, ಭಾರತ',
    heroLead: 'ಡಿಜಿಟಲ್ ಅನುಭವಗಳನ್ನು ನಿರ್ಮಿಸುತ್ತೇನೆ', heroEmphasis: 'ನಿಮ್ಮ ವ್ಯವಹಾರದ ಬೆಳವಣಿಗೆಗಾಗಿ.',
    description: 'ವ್ಯವಹಾರದ ಆಲೋಚನೆಗಳನ್ನು ಬಳಸಲು ಸುಲಭವಾದ ಡಿಜಿಟಲ್ ಅನುಭವಗಳನ್ನಾಗಿ ರೂಪಿಸುವ ಉತ್ತಮ ವೆಬ್‌ಸೈಟ್‌ಗಳು, ಬುದ್ಧಿವಂತ ಕಾರ್ಯವಿಧಾನಗಳು ಮತ್ತು ಕಸ್ಟಮ್ ಸಾಫ್ಟ್‌ವೇರ್‌ಗಳನ್ನು ವಿನ್ಯಾಸಗೊಳಿಸಿ ನಿರ್ಮಿಸುತ್ತೇನೆ.',
    workAction: 'ಕೆಲಸಗಳನ್ನು ನೋಡಿ',
    introHeading: 'ನಿಮ್ಮ ಮುಂದಿನ ಹೆಜ್ಜೆಗೆ ತಂತ್ರಜ್ಞಾನ ಪಾಲುದಾರ.',
    intro: 'ನಾನು ಮೋನಿಶ್ ಎಂಎಸ್, ಭಾರತದ ಬೆಂಗಳೂರಿನ ಸ್ವತಂತ್ರ ಡೆವಲಪರ್ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ ಪಾಲುದಾರ. ಪ್ರಾಯೋಗಿಕ ಪರಿಹಾರಗಳು ಮತ್ತು ಅರ್ಥಪೂರ್ಣ ಡಿಜಿಟಲ್ ಅನುಭವಗಳಿಗೆ ಒತ್ತು ನೀಡಿ, ವ್ಯವಹಾರಗಳಿಗಾಗಿ ವೆಬ್‌ಸೈಟ್‌ಗಳು, ಬುದ್ಧಿವಂತ ಸ್ವಯಂಚಾಲನಾ ವ್ಯವಸ್ಥೆಗಳು ಮತ್ತು ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕ ಸಾಫ್ಟ್‌ವೇರ್ ನಿರ್ಮಿಸುತ್ತೇನೆ.',
    introAmbition: 'ಎಲ್ಲರಿಗೂ ಬಳಸಲು ಸಾಧ್ಯವಾಗುವ ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯವಸ್ಥೆಗಳನ್ನು ನಿರ್ಮಿಸುವುದು ಮತ್ತು ಬಿಡುಗಡೆಯ ನಂತರವೂ ಅವುಗಳ ಬಗ್ಗೆ ಕಾಳಜಿ ವಹಿಸುವ ತಂಡಗಳ ಜೊತೆ ಕೆಲಸ ಮಾಡುವುದು ನನ್ನ ಗುರಿ.',
    workHeading: 'ಆಯ್ದ ಯೋಜನೆಗಳು', projectStatus: 'ಅಭಿವೃದ್ಧಿ ಹಂತದಲ್ಲಿದೆ',
    projects: [
      'ನವೀಕರಿಸಿದ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಧನಗಳಿಗಾಗಿ ಸಾಧನ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರ ತಂತ್ರಜ್ಞಾನ ವೇದಿಕೆ.',
      'ದಾಖಲೆಗಳಿಂದ ಮಾಹಿತಿ ಹೊರತೆಗೆಯುವಿಕೆ, ಪರಿಶೀಲನೆ, ಸ್ವಯಂಚಾಲನೆ ಮತ್ತು ಹಣಕಾಸು ವಿಶ್ಲೇಷಣೆಯನ್ನು ಕೇಂದ್ರೀಕರಿಸಿರುವ ಎಐ ಆಧಾರಿತ ದಾಖಲೆ ಹಾಗೂ ವ್ಯವಹಾರ ವಿಶ್ಲೇಷಣಾ ವೇದಿಕೆ.',
    ],
    serviceHeading: 'ನಿಮಗಾಗಿ ಏನು ನಿರ್ಮಿಸಬಹುದು?',
    serviceItems: [
      { title: 'ವ್ಯವಹಾರ ವೆಬ್‌ಸೈಟ್‌ಗಳು', description: 'ನಿಮ್ಮ ಸೇವೆಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಪರಿಚಯಿಸುವ ಮತ್ತು ಗ್ರಾಹಕರು ಸುಲಭವಾಗಿ ವಿಚಾರಿಸಲು ನೆರವಾಗುವ ವೇಗದ, ಪ್ರವೇಶಸಾಧ್ಯ ವೆಬ್‌ಸೈಟ್‌ಗಳು.' },
      { title: 'ಎಐ ಸ್ವಯಂಚಾಲನೆ', description: 'ಪುನರಾವರ್ತಿತ ಕೆಲಸಗಳನ್ನು ಕಡಿಮೆ ಮಾಡುವ ಮತ್ತು ತಂಡವು ಅಗತ್ಯ ಹಂತಗಳಲ್ಲಿ ಪರಿಶೀಲಿಸಬಹುದಾದ ದಾಖಲೆ ಹಾಗೂ ಕಾರ್ಯಾಚರಣಾ ವ್ಯವಸ್ಥೆಗಳು.' },
      { title: 'ಕಸ್ಟಮ್ ಸಾಫ್ಟ್‌ವೇರ್', description: 'ನಿಮ್ಮ ವ್ಯವಹಾರದ ಕಾರ್ಯವಿಧಾನಕ್ಕೆ ಹೊಂದುವ ಆಂತರಿಕ ಸಾಧನಗಳು ಮತ್ತು ವೆಬ್ ಅಪ್ಲಿಕೇಶನ್‌ಗಳು.' },
    ],
    capabilityLabel: 'ತಾಂತ್ರಿಕ ಸಾಮರ್ಥ್ಯಗಳು', capabilityHeading: 'ನಿರ್ಮಿಸುವ ವಿಧಾನ.',
    capabilities: ['ಸ್ಥಿರ ಪುಟಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡುವ ಫ್ರಂಟ್‌ಎಂಡ್ ಅಭಿವೃದ್ಧಿ', 'ಎಲ್ಲರಿಗೂ ಬಳಸಲು ಸಾಧ್ಯವಾಗುವ ಬಹುಭಾಷಾ ಇಂಟರ್‌ಫೇಸ್‌ಗಳು', 'ಸಂವಾದಾತ್ಮಕ ಗ್ರಾಫಿಕ್ಸ್ ಮತ್ತು ಅನಿಮೇಷನ್', 'ದಾಖಲೆ ಮತ್ತು ಕಾರ್ಯವಿಧಾನಗಳ ಸ್ವಯಂಚಾಲನೆ'],
    processHeading: 'ಅನ್ವೇಷಣೆಯಿಂದ ಬಿಡುಗಡೆಯವರೆಗೆ.',
    steps: [
      { title: 'ಅನ್ವೇಷಣೆ', description: 'ವ್ಯವಹಾರದ ಗುರಿ, ವ್ಯಾಪ್ತಿ ಮತ್ತು ಯಶಸ್ಸಿನ ಮಾನದಂಡಗಳನ್ನು ಒಪ್ಪಿಕೊಳ್ಳುವುದು.' },
      { title: 'ವಿನ್ಯಾಸ', description: 'ವಿಷಯದ ಕ್ರಮ, ಪರದೆಗೆ ಹೊಂದಿಕೊಳ್ಳುವ ವಿನ್ಯಾಸ ಮತ್ತು ಸಂವಹನಕ್ಕೆ ಅನುಮೋದನೆ.' },
      { title: 'ನಿರ್ಮಾಣ', description: 'ಅನುಮೋದಿತ ವಿನ್ಯಾಸವನ್ನು ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಭಾಗಗಳಾಗಿ ನಿರ್ಮಿಸುವುದು.' },
      { title: 'ಪರಿಶೀಲನೆ', description: 'ಪ್ರವೇಶಸಾಧ್ಯತೆ, ಕಾರ್ಯಕ್ಷಮತೆ ಮತ್ತು ಪ್ರಮುಖ ಬಳಕೆದಾರ ಕಾರ್ಯಗಳನ್ನು ಪರೀಕ್ಷಿಸುವುದು.' },
      { title: 'ಬಿಡುಗಡೆ', description: 'ವೆಬ್‌ಸೈಟ್ ಬಿಡುಗಡೆ ಮಾಡಿ, ಪರಿಶೀಲಿಸಿ, ಮಾಲೀಕತ್ವವನ್ನು ಹಸ್ತಾಂತರಿಸುವುದು.' },
    ],
    contactHeading: 'ನಿಮ್ಮ ಯೋಜನೆಯ ಬಗ್ಗೆ ಮಾತಾಡೋಣ.',
    contactDetail: 'ಪಾವತಿ ಆಧಾರಿತ ಯೋಜನೆಗಳಿಗಾಗಿ ನಿಮ್ಮ ಅಗತ್ಯಗಳು, ಬಜೆಟ್ ಮಿತಿ ಮತ್ತು ಗುರಿ ಸಮಯವನ್ನು ಒಳಗೊಂಡ ಚಿಕ್ಕ ವಿವರವನ್ನು ಸಿದ್ಧಪಡಿಸಿ.',
    github: 'GitHub ಪ್ರೊಫೈಲ್ ನೋಡಿ', footer: 'ಸ್ವತಂತ್ರ ಡೆವಲಪರ್ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ ಪಾಲುದಾರ',
  },
} satisfies Record<Locale, HomeCopy>;
