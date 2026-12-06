import type { Locale } from './routes';

type Messages = {
  name: string;
  role: string;
  home: string;
  skip: string;
  navigation: string;
  theme: string;
  system: string;
  light: string;
  dark: string;
};

export const languageNames = { en: 'English', kn: 'ಕನ್ನಡ' } satisfies Record<Locale, string>;

export const messages = {
  en: {
    name: 'MONISH MS',
    role: 'Independent Developer & Technology Partner',
    home: 'Home',
    skip: 'Skip to content',
    navigation: 'Main navigation',
    theme: 'Colour theme',
    system: 'System',
    light: 'Light',
    dark: 'Dark',
  },
  kn: {
    name: 'MONISH MS',
    role: 'ಸ್ವತಂತ್ರ ಡೆವಲಪರ್ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ ಪಾಲುದಾರ',
    home: 'ಮುಖಪುಟ',
    skip: 'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ',
    navigation: 'ಮುಖ್ಯ ನ್ಯಾವಿಗೇಷನ್',
    theme: 'ಬಣ್ಣದ ವಿನ್ಯಾಸ',
    system: 'ಸಾಧನದ ಸೆಟ್ಟಿಂಗ್',
    light: 'ತಿಳಿ',
    dark: 'ಗಾಢ',
  },
} satisfies Record<Locale, Messages>;
