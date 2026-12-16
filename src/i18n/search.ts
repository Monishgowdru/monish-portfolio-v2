import type { Locale, PageId } from './routes';

export const services = ['business','motion','premium','automation','redesign'] as const;
export const stories = ['portfolio','guide','speed'] as const;
export type Detail = typeof services[number] | typeof stories[number];
type Pair = [string, string];
export const metadata: Record<Locale, Record<Exclude<PageId, Detail>, Pair>> = {
  en: {
    home: ['Freelance Web Developer in Bengaluru | Monish MS','Independent developer and technology partner specializing in premium websites, interactive 3D experiences, AI automation and custom software. Available worldwide.'],
    about: ['About Monish MS | Independent Developer in Bengaluru','Meet Monish MS and learn how I work with founders to design websites, automate routine tasks and build software around their business.'],
    services: ['Website Design, Development & AI Automation | Monish MS','Compare custom business websites, interactive 3D design, redesigns and AI workflows. See what each project involves and how to start.'],
    work: ['Web Development & Product Portfolio | Monish MS','Explore my bilingual portfolio build and two interactive product concepts for refurbished electronics and financial documents.'],
    process: ['Website Design & Development Process | Monish MS','Follow a project from the first brief through design, development, testing and handover. See what you can review at each step.'],
    contact: ['Discuss a Website or Automation Project | Monish MS','Tell me about your business, audience and goals. Prepare a project enquiry or email me directly in English or Kannada.'],
    verixa: ['VERIXA Intelligence | Refurbished Laptop Inspection Concept','Explore a product in development for sellers, buyers and technicians, from laptop checks to digital inspection reports and retail workflows.'],
    docmint: ['DOCMINT | Document & Financial Intelligence Concept','Walk through a sample invoice from capture to approval and analysis. Explore the financial reporting concept behind DOCMINT.'],
  },
  kn: {
    home: ['ಬೆಂಗಳೂರಿನ ಸ್ವತಂತ್ರ ವೆಬ್ ಡೆವಲಪರ್ | Monish MS','ಬೆಂಗಳೂರಿನಿಂದ ಭಾರತ ಮತ್ತು ವಿದೇಶಗಳ ಉದ್ಯಮಗಳಿಗೆ ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ, 3D ಅನುಭವಗಳು, AI ಸ್ವಯಂಚಾಲನೆ ಮತ್ತು ತಂತ್ರಾಂಶ ಅಭಿವೃದ್ಧಿ ಸೇವೆಗಳು.'],
    about: ['ನನ್ನ ಪರಿಚಯ | Monish MS','ಉದ್ಯಮಿಗಳ ಜೊತೆ ಕೆಲಸ ಮಾಡುವ ನನ್ನ ವಿಧಾನ ಮತ್ತು ವೆಬ್‌ಸೈಟ್ ಹಾಗೂ ತಂತ್ರಾಂಶ ಅಭಿವೃದ್ಧಿಯ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.'],
    services: ['ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ ಮತ್ತು AI ಸ್ವಯಂಚಾಲನೆ | Monish MS','ವ್ಯವಹಾರಕ್ಕೆ ವೆಬ್‌ಸೈಟ್, 3D ವಿನ್ಯಾಸ, ಮರುವಿನ್ಯಾಸ ಮತ್ತು ಕೆಲಸದ ಸ್ವಯಂಚಾಲನೆಗಾಗಿ ಲಭ್ಯವಿರುವ ಸೇವೆಗಳನ್ನು ಹೋಲಿಸಿ.'],
    work: ['ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಉತ್ಪನ್ನ ಯೋಜನೆಗಳು | Monish MS','ನನ್ನ ದ್ವಿಭಾಷಾ ತಾಣದ ನಿರ್ಮಾಣ ಮತ್ತು ಲ್ಯಾಪ್‌ಟಾಪ್ ಪರಿಶೀಲನೆ ಹಾಗೂ ಹಣಕಾಸು ದಾಖಲೆಗಳ ನಿರ್ವಹಣೆಯ ಪ್ರಾತ್ಯಕ್ಷಿಕೆಗಳನ್ನು ನೋಡಿ.'],
    process: ['ಯೋಜನೆಯಿಂದ ಬಿಡುಗಡೆವರೆಗೆ | Monish MS','ವ್ಯವಹಾರದ ಅಗತ್ಯಗಳನ್ನು ಗುರುತಿಸುವುದರಿಂದ ವಿನ್ಯಾಸ, ಅಭಿವೃದ್ಧಿ, ಪರೀಕ್ಷೆ ಮತ್ತು ಹಸ್ತಾಂತರದವರೆಗೆ ಪ್ರತಿ ಹಂತವನ್ನು ತಿಳಿಯಿರಿ.'],
    contact: ['ಯೋಜನೆಯ ಬಗ್ಗೆ ಸಂಪರ್ಕಿಸಿ | Monish MS','ನಿಮ್ಮ ಉದ್ದೇಶ ಮತ್ತು ಗ್ರಾಹಕರ ಬಗ್ಗೆ ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಬರೆದು ಇಮೇಲ್ ಕರಡು ಸಿದ್ಧಪಡಿಸಿ.'],
    verixa: ['VERIXA Intelligence | ಲ್ಯಾಪ್‌ಟಾಪ್ ಪರಿಶೀಲನೆ','ಬಳಸಿದ ಲ್ಯಾಪ್‌ಟಾಪ್‌ಗಳ ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ, ವರದಿ ಮತ್ತು ಮಾರಾಟ ನಿರ್ವಹಣೆಯ ಪ್ರಸ್ತಾವಿತ ವ್ಯವಸ್ಥೆಯನ್ನು ನೋಡಿ.'],
    docmint: ['DOCMINT | ಹಣಕಾಸು ದಾಖಲೆಗಳ ವಿಶ್ಲೇಷಣೆ','ಮಾದರಿ ಬಿಲ್‌ನಿಂದ ಮಾಹಿತಿ ಪಡೆಯುವುದು, ಪರಿಶೀಲನೆ, ಅನುಮೋದನೆ ಮತ್ತು ವೆಚ್ಚದ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಪ್ರಾತ್ಯಕ್ಷಿಕೆಯಲ್ಲಿ ನೋಡಿ.'],
  },
};

type Entry = { title:string; intro:string; sections:Pair[]; related:PageId };
export const entries:Record<Locale,Record<Detail,Entry>> = {
  en: {
    business: {
      title:'Business website development', related:'guide',
      intro:'I build custom websites for service businesses. A visitor should be able to find the right service, see an example and ask for a quote from their phone.',
      sections:[
        ['Start with a customer question','For an interior studio, “Do you take on small apartments?” matters more than a list of design awards. I would pair a compact home project with its floor area, scope and a link to discuss a similar space.'],
        ['What you take away','We agree on the pages and who will update them. I build responsive layouts, connect the enquiry route and check it on mobile. At handover we walk through hosting, domain access and a real content change.'],
        ['What should I send first?','Send your service list, the areas you serve and three questions customers ask before booking. One recent project with permission to show it is a useful starting point.'],
      ]},
    motion: {
      title:'3D and animated website design', related:'speed',
      intro:'Show a product from every angle or explain a process as the reader scrolls. I design interactive websites with Three.js, WebGL and GSAP.',
      sections:[
        ['Choose the interaction','If buyers need to see where a connector sits, a rotatable product model can answer that question. If they need to understand assembly, a short sequence of labelled views may be clearer.'],
        ['Test the lighter version first','I start with a still image and the essential explanation in HTML. We add motion in layers, then check keyboard access, reduced motion and a phone with limited graphics support.'],
        ['Do I need a 3D model?','Send any product photography, drawings or licensed model you have. We can decide whether to adapt existing assets, scope modelling separately or use a photo sequence.'],
      ]},
    premium: {
      title:'Premium website design for brands', related:'portfolio',
      intro:'For studios, hospitality businesses and personal brands, I design editorial websites around original photography, typography and the decisions visitors need to make.',
      sections:[
        ['Give each image a purpose','A hotel guest might want to compare the view, the light and the space around the bed. I would group those images by room type and keep the booking link within reach.'],
        ['Agree on a visual direction','We review one representative page at phone and desktop sizes. Once the direction is clear, I extend its type scale, colour, spacing and image treatments across the site.'],
        ['What if the photography is unfinished?','A contact sheet is enough for layout planning. We identify gaps and agree on crops and usage rights before publishing final imagery.'],
      ]},
    automation: {
      title:'AI workflow automation for businesses', related:'docmint',
      intro:'I help teams turn repetitive document work into a reviewable process. We start with one task, a small set of redacted examples and a clear approval step.',
      sections:[
        ['Map a real exception','Consider a supplier invoice with a total that differs from the purchase order. The workflow should show both values, flag the mismatch and send it to a named reviewer before anything is recorded.'],
        ['Measure a pilot','We compare the current manual process with a trial on the same sample. We record corrected fields, missed exceptions and review time before deciding whether to connect a live system.'],
        ['What should I share?','Describe the tools you use and the step that slows you down. Keep customer data, financial records and credentials out of the initial enquiry. DOCMINT illustrates the concept with sample data.'],
      ]},
    redesign: {
      title:'Website redesign and migration', related:'guide',
      intro:'I review how people use your current website and plan a redesign around the pages, content and search traffic worth keeping.',
      sections:[
        ['Find the point of friction','Try asking for a quote on your own phone. If the form is hard to find or a required field makes no sense to a first-time visitor, fix that journey before deciding how much to rebuild.'],
        ['Protect existing links','I map old URLs to their replacements, retain useful addresses, plan permanent redirects where necessary and check navigation, analytics and contact links before launch.'],
        ['Will the old site stay available?','We can review the replacement on a separate preview while the current site serves visitors. The launch plan covers DNS, backup and rollback responsibilities.'],
      ]},
    portfolio: {
      title:'Building a bilingual 3D portfolio', related:'motion',
      intro:'A personal project by Monish MS. I wanted a visitor to explore my work in English or Kannada and write an enquiry even if the 3D scene never loaded.',
      sections:[
        ['One page map for two languages','I used Astro to generate separate URLs for English and Kannada. The language selector uses the same page identifier in both languages, so switching from a product demonstration keeps the visitor on that product.'],
        ['Keeping the first screen usable','The hero includes a still sculpture image. Three.js adds depth and GSAP handles motion. The heading, work link and enquiry link live in the page markup, independent of the canvas.'],
        ['A deliberate trade-off','The enquiry tool prepares a draft in the visitor’s email app. That avoids storing project details on the portfolio server, but visitors must send the message themselves. A direct email link gives them another way to start.'],
        ['How to inspect the result','Open DOCMINT, switch languages and check the page address. Then try navigating from the homepage with reduced motion enabled. These checks tell me more about the experience than a single speed score.'],
      ]},
    guide: {
      title:'What to include in a website brief', related:'business',
      intro:'A useful website brief can fit on one page. Give your developer a customer, a decision and a way to tell whether the website helped.',
      sections:[
        ['Write one customer journey','“A Bengaluru homeowner wants to compare two kitchen renovations and request a visit” gives a designer a concrete task. It implies project photos, service areas and a contact route.'],
        ['List what is ready','Mark each photo, product description and testimonial as ready, awaiting permission or missing. Assign a person to each gap. This makes content work visible before it delays a launch.'],
        ['Make quotes comparable','Ask each developer to separate design, development, content, hosting renewals and ongoing edits. Ask who owns the domain and source files. Compare the same scope across proposals.'],
        ['Copy this starting point','My customers are ___. They need to decide ___. The evidence I can share is ___. The action I want is ___. After launch, ___ will update the site.'],
      ]},
    speed: {
      title:'When should a website use 3D?', related:'motion',
      intro:'Before commissioning a 3D hero, try a still image on a phone. Ask someone unfamiliar with the product to describe what it does and what they would tap next.',
      sections:[
        ['Find the missing view','If they cannot see how a hinge folds, show the opening sequence. If they cannot tell what the product costs, a clearer price or quote link will help more than rotation.'],
        ['Compare two versions','Test the still and interactive versions on the same device and connection. Repeat each from a fresh load. Record when the main content becomes visible and whether taps respond while the scene loads.'],
        ['Keep an exit route','Try keyboard navigation, reduced motion and a browser without WebGL. Keep a labelled image or text explanation available. If essential information disappears, the fallback needs work before launch.'],
      ]},
  },
  kn: {
    business:{title:'ವ್ಯವಹಾರಕ್ಕಾಗಿ ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ',related:'guide',
      intro:'ಮೊಬೈಲ್‌ನಲ್ಲೇ ಸೇವೆಯನ್ನು ಹುಡುಕಿ, ಹಿಂದಿನ ಕೆಲಸದ ಉದಾಹರಣೆ ನೋಡಿ, ದರ ಕೇಳಲು ಅನುಕೂಲವಾಗುವಂತೆ ವೆಬ್‌ಸೈಟ್ ನಿರ್ಮಿಸುತ್ತೇನೆ.',
      sections:[
        ['ಗ್ರಾಹಕರ ಪ್ರಶ್ನೆಯಿಂದ ಆರಂಭಿಸೋಣ','ಒಳಾಂಗಣ ವಿನ್ಯಾಸ ಸಂಸ್ಥೆಗೆ ಸಣ್ಣ ಫ್ಲ್ಯಾಟ್‌ಗಳ ಕೆಲಸ ಮಾಡುತ್ತೀರಾ ಎಂಬ ಪ್ರಶ್ನೆ ಬರಬಹುದು. ಅಂತಹ ಒಂದು ಮನೆಯ ಚಿತ್ರ, ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಮಾಡಿದ ಕೆಲಸದ ವಿವರವನ್ನು ಒಟ್ಟಿಗೆ ತೋರಿಸಬಹುದು.'],
        ['ಹಸ್ತಾಂತರ','ಪುಟಗಳು ಮತ್ತು ಅವುಗಳ ನಿರ್ವಹಣೆಯನ್ನು ಮೊದಲೇ ನಿರ್ಧರಿಸೋಣ. ಮೊಬೈಲ್‌ನಲ್ಲಿ ವಿಚಾರಣೆಯ ಕ್ರಮ ಪರೀಕ್ಷಿಸಿ, ಹೋಸ್ಟಿಂಗ್ ಮತ್ತು ವಿಷಯ ಬದಲಿಸುವ ವಿಧಾನವನ್ನು ವಿವರಿಸುತ್ತೇನೆ.'],
        ['ಮೊದಲು ಏನು ಕಳುಹಿಸಬೇಕು?','ಸೇವೆಗಳ ಪಟ್ಟಿ, ಸೇವೆ ನೀಡುವ ಪ್ರದೇಶಗಳು ಮತ್ತು ಗ್ರಾಹಕರು ಹೆಚ್ಚಾಗಿ ಕೇಳುವ ಮೂರು ಪ್ರಶ್ನೆಗಳನ್ನು ಕಳುಹಿಸಿ.']]},
    motion:{title:'3D ಮತ್ತು ಅನಿಮೇಷನ್ ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ',related:'speed',
      intro:'ಉತ್ಪನ್ನವನ್ನು ಹಲವು ಕೋನಗಳಿಂದ ನೋಡಲು ಅಥವಾ ಒಂದು ಪ್ರಕ್ರಿಯೆಯನ್ನು ಹಂತ ಹಂತವಾಗಿ ತಿಳಿಯಲು Three.js, WebGL ಮತ್ತು GSAP ಬಳಸುತ್ತೇನೆ.',
      sections:[
        ['ಸರಿಯಾದ ವಿಧಾನ','ಸಾಧನದ ಸಂಪರ್ಕ ಕೊಂಡಿ ಎಲ್ಲಿದೆ ಎಂದು ತೋರಿಸಲು ತಿರುಗಿಸಬಹುದಾದ ಮಾದರಿ ಉಪಯುಕ್ತ. ಜೋಡಿಸುವ ಕ್ರಮಕ್ಕೆ ವಿವರಣೆಯಿರುವ ಚಿತ್ರಗಳ ಸರಣಿ ಸಾಕಾಗಬಹುದು.'],
        ['ಮೊಬೈಲ್ ಪರೀಕ್ಷೆ','ಮೊದಲು ಸ್ಥಿರ ಚಿತ್ರ ಮತ್ತು ಪಠ್ಯ ಸಿದ್ಧಪಡಿಸುತ್ತೇನೆ. ನಂತರ ಚಲನೆ ಸೇರಿಸಿ ಕೀಬೋರ್ಡ್, ಕಡಿಮೆ ಚಲನೆ ಮತ್ತು ಸಾಮಾನ್ಯ ಫೋನ್‌ನಲ್ಲಿ ಪರೀಕ್ಷಿಸುತ್ತೇನೆ.'],
        ['3D ಮಾದರಿ ಬೇಕೇ?','ನಿಮ್ಮ ಬಳಿ ಇರುವ ಚಿತ್ರ ಅಥವಾ ಬಳಸಲು ಅನುಮತಿ ಇರುವ ಮಾದರಿ ಕಳುಹಿಸಿ. ಹೊಸ ಮಾದರಿ ಬೇಕೇ ಎಂಬುದನ್ನು ಒಟ್ಟಿಗೆ ನಿರ್ಧರಿಸೋಣ.']]},
    premium:{title:'ಬ್ರ್ಯಾಂಡ್‌ಗಳಿಗೆ ಪ್ರೀಮಿಯಂ ವೆಬ್ ವಿನ್ಯಾಸ',related:'portfolio',
      intro:'ಸ್ಟುಡಿಯೋ, ಹೋಟೆಲ್ ಮತ್ತು ವೈಯಕ್ತಿಕ ಬ್ರ್ಯಾಂಡ್‌ಗಳಿಗೆ ಛಾಯಾಚಿತ್ರ, ಅಕ್ಷರಶೈಲಿ ಹಾಗೂ ಸರಳ ನ್ಯಾವಿಗೇಷನ್ ಮೂಲಕ ವಿಶಿಷ್ಟ ತಾಣ ನಿರ್ಮಿಸುತ್ತೇನೆ.',
      sections:[
        ['ಚಿತ್ರಗಳ ಆಯ್ಕೆ','ಹೋಟೆಲ್ ಕೊಠಡಿ ಆಯ್ಕೆ ಮಾಡಲು ಕಿಟಕಿಯ ನೋಟ, ಬೆಳಕು ಮತ್ತು ಸ್ಥಳಾವಕಾಶ ಮುಖ್ಯ. ಪ್ರತಿ ಕೊಠಡಿಯ ಚಿತ್ರಗಳ ಜೊತೆಗೆ ಬುಕಿಂಗ್ ಲಿಂಕ್ ಇರಿಸಬಹುದು.'],
        ['ವಿನ್ಯಾಸದ ಪರಿಶೀಲನೆ','ಮೊದಲು ಒಂದು ಪುಟವನ್ನು ಫೋನ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ, ಆಯ್ದ ಶೈಲಿಯನ್ನು ಉಳಿದ ಪುಟಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತೇನೆ.'],
        ['ಚಿತ್ರಗಳು ಸಿದ್ಧವಾಗಿಲ್ಲದಿದ್ದರೆ?','ಆರಂಭಕ್ಕೆ ಮಾದರಿ ಚಿತ್ರಗಳು ಸಾಕು. ಪ್ರಕಟಿಸುವ ಮೊದಲು ಅಂತಿಮ ಚಿತ್ರ ಮತ್ತು ಬಳಕೆಯ ಅನುಮತಿ ಪರಿಶೀಲಿಸೋಣ.']]},
    automation:{title:'ವ್ಯವಹಾರಕ್ಕಾಗಿ AI ಸ್ವಯಂಚಾಲನೆ',related:'docmint',
      intro:'ದಾಖಲೆಗಳ ಪುನರಾವರ್ತಿತ ಕೆಲಸವನ್ನು ಸುಲಭಗೊಳಿಸಲು ಮೊದಲು ಒಂದು ಕಾರ್ಯ, ಗುರುತು ಮರೆಮಾಡಿದ ಮಾದರಿಗಳು ಮತ್ತು ಅನುಮೋದನೆಯ ಹಂತವನ್ನು ಆಯ್ಕೆ ಮಾಡೋಣ.',
      sections:[
        ['ವ್ಯತ್ಯಾಸವನ್ನು ಗುರುತಿಸುವುದು','ಬಿಲ್ ಮತ್ತು ಖರೀದಿ ಆದೇಶದ ಮೊತ್ತ ಬೇರೆ ಇದ್ದರೆ ಎರಡನ್ನೂ ತೋರಿಸಿ, ದಾಖಲಿಸುವ ಮೊದಲು ಪರಿಶೀಲಕರಿಗೆ ಕಳುಹಿಸುವ ವ್ಯವಸ್ಥೆ ರೂಪಿಸಬಹುದು.'],
        ['ಪ್ರಾಯೋಗಿಕ ಪರೀಕ್ಷೆ','ಒಂದೇ ಮಾದರಿಯಲ್ಲಿ ಕೈಯಿಂದ ಮಾಡುವ ಕೆಲಸ ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಕ್ರಮವನ್ನು ಹೋಲಿಸಿ, ತಿದ್ದುಪಡಿ ಹಾಗೂ ಪರಿಶೀಲನೆಯ ಸಮಯ ದಾಖಲಿಸೋಣ.'],
        ['ಏನು ಹಂಚಿಕೊಳ್ಳಬೇಕು?','ಈಗಿನ ಕೆಲಸದ ಕ್ರಮ ತಿಳಿಸಿ. ಮೊದಲ ಸಂದೇಶದಲ್ಲಿ ಖಾಸಗಿ ದಾಖಲೆ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಕಳುಹಿಸಬೇಡಿ. DOCMINT ಪ್ರಾತ್ಯಕ್ಷಿಕೆಯಲ್ಲಿ ಮಾದರಿ ಮಾಹಿತಿ ಬಳಕೆಯಾಗಿದೆ.']]},
    redesign:{title:'ವೆಬ್‌ಸೈಟ್ ಮರುವಿನ್ಯಾಸ ಮತ್ತು ಸ್ಥಳಾಂತರ',related:'guide',
      intro:'ಈಗಿನ ತಾಣದಲ್ಲಿ ಗ್ರಾಹಕರಿಗೆ ಎದುರಾಗುವ ತೊಂದರೆಗಳನ್ನು ಗುರುತಿಸಿ ಉಪಯುಕ್ತ ಪುಟಗಳು ಮತ್ತು ಲಿಂಕ್‌ಗಳನ್ನು ಉಳಿಸಿಕೊಂಡು ಬದಲಾವಣೆ ರೂಪಿಸುತ್ತೇನೆ.',
      sections:[
        ['ಮೊದಲ ಪರೀಕ್ಷೆ','ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ದರ ಕೇಳಲು ಪ್ರಯತ್ನಿಸಿ. ಫಾರ್ಮ್ ಹುಡುಕುವುದು ಕಷ್ಟವಾದರೆ ಮೊದಲು ಆ ಹಂತ ಸರಿಪಡಿಸೋಣ.'],
        ['ಹಳೆಯ ಲಿಂಕ್‌ಗಳು','ಹಳೆಯ ಮತ್ತು ಹೊಸ ವಿಳಾಸಗಳ ಪಟ್ಟಿ ತಯಾರಿಸಿ, ಅಗತ್ಯವಿರುವ ಕಡೆ ಮರುನಿರ್ದೇಶನ ಮತ್ತು ಸಂಪರ್ಕ ಲಿಂಕ್‌ಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತೇನೆ.'],
        ['ಹಳೆಯ ತಾಣ ಲಭ್ಯವಿರುತ್ತದೆಯೇ?','ಈಗಿನ ತಾಣ ಚಾಲನೆಯಲ್ಲಿರುವಾಗಲೇ ಹೊಸ ಆವೃತ್ತಿಯನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಪರಿಶೀಲಿಸಬಹುದು. ಬಿಡುಗಡೆಗೆ ಮುನ್ನ ಬ್ಯಾಕಪ್ ಯೋಜನೆ ಸಿದ್ಧಪಡಿಸೋಣ.']]},
    portfolio:{title:'ದ್ವಿಭಾಷಾ 3D ಪೋರ್ಟ್‌ಫೋಲಿಯೊ ನಿರ್ಮಾಣ',related:'motion',
      intro:'ಇದು ನನ್ನ ವೈಯಕ್ತಿಕ ಯೋಜನೆ. 3D ದೃಶ್ಯ ಕಾಣದಿದ್ದರೂ ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕೆಲಸ ನೋಡಿ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಬೇಕು ಎಂಬುದು ನನ್ನ ಉದ್ದೇಶ.',
      sections:[
        ['ಎರಡು ಭಾಷೆಗಳಿಗೆ ಒಂದೇ ಪುಟದ ನಕ್ಷೆ','Astro ಬಳಸಿ ಪ್ರತಿ ಭಾಷೆಗೆ ಪ್ರತ್ಯೇಕ ವಿಳಾಸ ನಿರ್ಮಿಸಿದೆ. ಉತ್ಪನ್ನದ ಪುಟದಲ್ಲಿ ಭಾಷೆ ಬದಲಿಸಿದಾಗ ಅದೇ ಉತ್ಪನ್ನದ ವಿವರ ತೆರೆಯುತ್ತದೆ.'],
        ['ಮೊದಲ ಪರದೆ','ಸ್ಥಿರ ಚಿತ್ರದ ಜೊತೆಗೆ Three.js ಮತ್ತು GSAP ಬಳಸಿದೆ. ಶೀರ್ಷಿಕೆ ಹಾಗೂ ಸಂಪರ್ಕ ಲಿಂಕ್‌ಗಳು 3D ದೃಶ್ಯದಿಂದ ಸ್ವತಂತ್ರವಾಗಿವೆ.'],
        ['ಇಮೇಲ್ ಕರಡು','ವಿಚಾರಣೆಯ ವಿವರ ತಾಣದಲ್ಲಿ ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ. ಇಮೇಲ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಕರಡು ತೆರೆದ ನಂತರ ನೀವೇ ಕಳುಹಿಸಬೇಕು. ನೇರ ಇಮೇಲ್ ಲಿಂಕ್ ಕೂಡ ಇದೆ.'],
        ['ಪರೀಕ್ಷಿಸುವ ವಿಧಾನ','DOCMINT ಪುಟದಲ್ಲಿ ಭಾಷೆ ಬದಲಿಸಿ ವಿಳಾಸ ಗಮನಿಸಿ. ನಂತರ ಕಡಿಮೆ ಚಲನೆ ಆಯ್ಕೆ ಮಾಡಿ ಮುಖಪುಟದ ಲಿಂಕ್‌ಗಳನ್ನು ಬಳಸಿ ನೋಡಿ.']]},
    guide:{title:'ವೆಬ್‌ಸೈಟ್ ಯೋಜನೆಯ ವಿವರ ಬರೆಯುವುದು ಹೇಗೆ?',related:'business',
      intro:'ನಿಮ್ಮ ಗ್ರಾಹಕರು ಯಾರು, ಅವರು ಯಾವ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಬೇಕು ಮತ್ತು ಫಲಿತಾಂಶ ತಿಳಿಯುವುದು ಹೇಗೆ ಎಂಬುದನ್ನು ಒಂದು ಪುಟದಲ್ಲಿ ಬರೆಯಿರಿ.',
      sections:[
        ['ಒಂದು ಉದಾಹರಣೆ','ಬೆಂಗಳೂರಿನ ಮನೆ ಮಾಲೀಕರು ಎರಡು ಅಡುಗೆಮನೆ ವಿನ್ಯಾಸ ಹೋಲಿಸಿ ಭೇಟಿಗೆ ಸಮಯ ಕೇಳಬೇಕು. ಇದಕ್ಕೆ ಚಿತ್ರಗಳು, ಸೇವಾ ಪ್ರದೇಶ ಮತ್ತು ಸಂಪರ್ಕ ಲಿಂಕ್ ಬೇಕು.'],
        ['ಸಿದ್ಧವಿರುವ ಮಾಹಿತಿ','ಚಿತ್ರ ಮತ್ತು ಗ್ರಾಹಕರ ಅಭಿಪ್ರಾಯಗಳಿಗೆ ಅನುಮತಿ ಇದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ. ಉಳಿದ ಮಾಹಿತಿ ಯಾರು ಒದಗಿಸುತ್ತಾರೆ ಎಂದು ಬರೆಯಿರಿ.'],
        ['ದರ ಹೋಲಿಕೆ','ವಿನ್ಯಾಸ, ಅಭಿವೃದ್ಧಿ, ಹೋಸ್ಟಿಂಗ್ ನವೀಕರಣ ಮತ್ತು ನಿರ್ವಹಣೆಯ ವೆಚ್ಚ ಪ್ರತ್ಯೇಕವಾಗಿ ಕೇಳಿ. ಡೊಮೇನ್ ಹಾಗೂ ಕೋಡ್ ಯಾರಿಗೆ ಸೇರಬೇಕು ಎಂದು ನಿರ್ಧರಿಸಿ.'],
        ['ಆರಂಭದ ರೂಪ','ನನ್ನ ಗ್ರಾಹಕರು ___. ಅವರು ನಿರ್ಧರಿಸಬೇಕಾದದ್ದು ___. ನನ್ನ ಬಳಿ ಇರುವ ಉದಾಹರಣೆ ___. ತಾಣವನ್ನು ನಿರ್ವಹಿಸುವವರು ___.']]},
    speed:{title:'ವೆಬ್‌ಸೈಟ್‌ಗೆ 3D ಯಾವಾಗ ಬೇಕು?',related:'motion',
      intro:'ಮೊದಲು ಫೋನ್‌ನಲ್ಲಿ ಸ್ಥಿರ ಚಿತ್ರ ತೋರಿಸಿ. ಉತ್ಪನ್ನದ ಪರಿಚಯವಿಲ್ಲದ ವ್ಯಕ್ತಿಗೆ ಅದರ ಉಪಯೋಗ ಮತ್ತು ಮುಂದೆ ಏನು ಮಾಡಬೇಕೆಂದು ಕೇಳಿ.',
      sections:[
        ['ಯಾವ ನೋಟ ಬೇಕು?','ಸಾಧನ ಹೇಗೆ ಮಡಚುತ್ತದೆ ಎಂಬುದಕ್ಕೆ ಚಲನೆಯ ದೃಶ್ಯ ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಬೆಲೆ ತಿಳಿಯದಿದ್ದರೆ ಸ್ಪಷ್ಟವಾದ ದರ ಅಥವಾ ವಿಚಾರಣೆಯ ಲಿಂಕ್ ಸಾಕು.'],
        ['ಹೋಲಿಸಿ','ಒಂದೇ ಫೋನ್ ಮತ್ತು ಸಂಪರ್ಕದಲ್ಲಿ ಎರಡೂ ಆವೃತ್ತಿಗಳನ್ನು ಹೊಸದಾಗಿ ತೆರೆಯಿರಿ. ವಿಷಯ ಕಾಣಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು ಮತ್ತು ಲಿಂಕ್‌ಗಳು ತಕ್ಷಣ ಕೆಲಸ ಮಾಡುತ್ತವೆಯೇ ಎಂದು ನೋಡಿ.'],
        ['ಪರ್ಯಾಯ ವ್ಯವಸ್ಥೆ','ಕೀಬೋರ್ಡ್, ಕಡಿಮೆ ಚಲನೆ ಹಾಗೂ WebGL ಇಲ್ಲದ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ. ಮುಖ್ಯ ವಿವರಗಳು ಪಠ್ಯ ಅಥವಾ ಚಿತ್ರದಲ್ಲೂ ಲಭ್ಯವಿರಲಿ.']]},
  },
};
