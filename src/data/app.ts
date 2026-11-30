/**
 * The COFA Support iPhone app, as the home page presents it. The words match the App Store
 * listing (docs/app-store-listing.md in the app repo) and the app's own screens; change them
 * together.
 */

/**
 * The app's App Store page. Leave it null until the app is live: the home page then says
 * "Coming soon to the App Store" as plain text. Apple's badge may only link to a live App
 * Store page, so the badge appears only once this is set.
 *
 * When it goes live:
 * 1. Set this to the App Store link, for example https://apps.apple.com/app/id6814632860
 * 2. Download the official "Download on the App Store" badge (black, US English, SVG) from
 *    Apple's App Store Marketing Tools (https://toolbox.marketingtools.apple.com) and save it,
 *    unchanged, as public/app-store-badge.svg. Do not redraw, recolour or crop it.
 */
export const APP_STORE_URL: string | null = null;

/** App Store Connect app ID, used for Safari's Smart App Banner once the app is live. */
export const APP_STORE_ID = '6814632860';

export const APP_STORE_BADGE = '/app-store-badge.svg';

export interface AppScreenshot {
  /** Matches the App Store screenshot order. */
  number: number;
  caption: string;
  /** Short label above the feature heading. */
  topic: string;
  /** Section id that the home page's "What do you want to do?" buttons jump to. */
  anchor?: string;
  /** What the feature does, in the listing's words. */
  body: string[];
  /**
   * A real app screenshot in public/screenshots/, for example '/screenshots/2-passport.png'.
   * Null shows a marked placeholder. Never fill this with a mock-up or generated image.
   */
  src: string | null;
}

export const APP_SCREENSHOTS: readonly AppScreenshot[] = [
  {
    number: 1,
    caption: 'Made for FSM citizens living under COFA',
    topic: 'COFA Support for iPhone',
    body: [],
    src: null,
  },
  {
    number: 2,
    caption: 'Fill out your passport application, step by step',
    topic: 'Passport',
    anchor: 'passport',
    body: [
      'Fill out the application for your first FSM passport, a renewal, or a replacement for a passport that was lost, stolen, or damaged.',
      'Answer simple questions, one step at a time. Your answers save as you go, so you can stop and come back later.',
    ],
    src: null,
  },
  {
    number: 3,
    caption: 'Your passport application, ready to print',
    topic: 'Passport',
    body: [
      'The app fills in the real FSM passport application (Form 500B) for you, ready to print, sign, and send. Replacing a lost, stolen, or damaged passport? The app adds the Embassy\u2019s affidavit too.',
      'See what to bring, the estimated fees, and where to send your application.',
    ],
    src: null,
  },
  {
    number: 4,
    caption: 'Find your I-94 record with step-by-step help',
    topic: 'I-94',
    anchor: 'i94',
    body: [
      'Your I-94 shows that you entered the U.S. legally. COFA Support opens the official U.S. CBP website inside the app and guides you through it.',
      'Tap to fill in your name, date of birth, and passport number, then save a copy of your I-94 on your iPhone to print or share.',
    ],
    src: null,
  },
  {
    number: 5,
    caption: 'Fill out your FSM voter registration',
    topic: 'Voting',
    anchor: 'voting',
    body: [
      'Fill out the voter registration application. Pick your state and election district from the official list.',
      'Fill out the absentee ballot application for the March 2, 2027 FSM Congressional General Election. Requests for a ballot by mail must arrive by January 21, 2027.',
    ],
    src: null,
  },
  {
    number: 6,
    caption: 'Sign on screen, or print and sign by hand',
    topic: 'Signing',
    body: [
      'Sign election forms on the screen, or print them and sign by hand.',
      'A signed voter registration can be emailed to the National Election Office from your own Mail app.',
    ],
    src: null,
  },
  {
    number: 7,
    caption: 'Your answers stay on your iPhone',
    topic: 'Privacy',
    body: [
      'Your answers, saved details, and documents are encrypted on your iPhone, and you can lock them with Face ID. Nothing you type is sent to us.',
      'Your I-94 details go only to the official CBP website, when you choose to use it. You can delete everything at any time in Settings.',
    ],
    src: null,
  },
];

/** "Made for your phone" in the listing, without the points the sections above already make. */
export const APP_FACTS = [
  'No account and no sign-in.',
  'Save details for yourself and your family once, and use them on every form.',
  'Keep copies of your passport, I-94, and other documents in one place.',
  'Share your PDF, save it to Files, or print it with AirPrint.',
  'Contact the FSM Embassy and consulates from the Help tab.',
  'Supports larger text sizes, VoiceOver, and Dark Mode.',
] as const;
