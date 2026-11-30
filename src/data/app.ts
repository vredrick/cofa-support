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
    caption: 'Apply for your FSM passport, step by step',
    topic: 'Passport',
    body: [
      'Answer plain-language questions about yourself and your parents, one step at a time. Your answers save automatically, so you can stop and come back later.',
      'Help with passport requirements, fees, and where to send your application is built in.',
    ],
    src: null,
  },
  {
    number: 3,
    caption: 'Your passport application, ready to print',
    topic: 'Passport',
    body: [
      'The app fills in the real passport application form (Form 500B) for you and makes a PDF. Share it, save it to Files, or print it with AirPrint.',
      'Then sign it in front of a notary and mail it with your photos and the fee.',
    ],
    src: null,
  },
  {
    number: 4,
    caption: 'Find your I-94 record with step-by-step help',
    topic: 'I-94',
    body: [
      'Your I-94 shows you entered the U.S. legally. The app opens the official U.S. CBP website, guides you through each step, and fills in your details when you tap.',
      'Getting your I-94 record from CBP is free.',
    ],
    src: null,
  },
  {
    number: 5,
    caption: 'Register to vote in FSM elections',
    topic: 'Voting',
    body: [
      'Fill out the voter registration application, including the sworn affidavit. Pick your state and election district from the official list.',
      'You can also request an absentee ballot for the March 2, 2027 FSM Congressional General Election.',
    ],
    src: null,
  },
  {
    number: 6,
    caption: 'Sign on screen, or print and sign by hand',
    topic: 'Signing',
    body: [
      'On election forms, draw your signature on the screen, or print the form and sign it on paper.',
      'If you sign on screen, you can email your voter registration and copies of your documents to the National Election Office from your own Mail app.',
    ],
    src: null,
  },
  {
    number: 7,
    caption: 'Your answers stay on your iPhone',
    topic: 'Privacy',
    body: [
      'There is no account and no sign-in. Nothing you type is uploaded. Saved forms are encrypted on your iPhone.',
      'A form leaves your phone only when you choose to share, print, save, or email it. You can delete everything at any time in Settings.',
    ],
    src: null,
  },
];

/** "Made for your phone" in the listing, without the points the sections above already make. */
export const APP_FACTS = [
  'Free. No ads and no in-app purchases.',
  'No account and no sign-in.',
  'The forms work without internet.',
  'Keep more than one form, for yourself or for family members.',
  'Share the PDF, save it to Files, or print it with AirPrint.',
  'Supports larger text sizes, VoiceOver, and Dark Mode.',
] as const;
