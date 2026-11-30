export type NationStatus = 'available' | 'coming-soon';

export interface NationInfo {
  id: string;
  name: string;
  fullName: string;
  status: NationStatus;
  passportImage: string;
}

export const NATIONS: NationInfo[] = [
  {
    id: 'fsm',
    name: 'FSM',
    fullName: 'Federated States of Micronesia',
    status: 'available',
    passportImage: '/passport-fsm.webp',
  },
  {
    id: 'rmi',
    name: 'RMI',
    fullName: 'Republic of the Marshall Islands',
    status: 'coming-soon',
    passportImage: '/passport-rmi.png',
  },
  {
    id: 'palau',
    name: 'Palau',
    fullName: 'Republic of Palau',
    status: 'coming-soon',
    passportImage: '/passport-palau.png',
  },
];

// Keep identical to public/content/fsm.json, which the iOS app fetches as its content
// update. nations.test.ts fails if the two drift apart.
export const FSM_PASSPORT_INFO = {
  requirements: [
    'Completed Form 500B (made by this app), signed in front of a notary',
    'Two identical passport photos (1 3/16 x 1 3/4 inches)',
    'New passport: court-registered birth certificate (marriage certificate if your name changed; naturalization certificate if naturalized)',
    'Renewal: your expired passport',
    'Lost, stolen or damaged: a sworn affidavit, and the passport if you still have it',
    'Fee by money order or cashier\'s check payable to FSM National Treasury',
  ],
  fees: [
    { label: 'New or renewal passport', amount: '$50.00' },
    { label: 'Lost, stolen or damaged passport', amount: '$75.00' },
    { label: 'No blank visa pages left', amount: '$25.00' },
  ],
  processingTime: [
    { label: 'At the passport office', duration: 'Usually about 7 days' },
    { label: 'Mail to and from Pohnpei', duration: 'Allow extra weeks' },
  ],
  offices: [
    {
      name: 'Mail your application to: FSM Division of Immigration & Labor',
      address: 'FSM National Government, Department of Justice, Division of Immigration & Labor, P.O. Box PS-157, Palikir, Pohnpei FSM 96941 · (691) 320-5844 · FedEx or DHL: same address without the P.O. box',
    },
    {
      name: 'FSM Embassy, Washington, D.C.',
      address: '1016 16th Street NW, Suite 500, Washington, DC 20036 · (202) 223-4383 · dcmission@fsmembassy.fm',
    },
    {
      name: 'FSM Consulate, Honolulu',
      address: '3049 Ualena Street, Suite 412, Honolulu, HI 96819 · (808) 836-4775 · fsmconsulatehnl@fsmcghnl.com',
    },
    {
      name: 'FSM Consulate, Guam',
      address: '1755 Army Drive, Route 16, Harmon, Guam 96913 · (671) 646-9154 · fsmcgguam@gmail.com',
    },
    {
      name: 'FSM Consulate, Portland',
      address: '2625 SE 98th Avenue, Portland, OR 97266 · (971) 277-5488 or (503) 483-7149 · cg.portland@gov.fm',
    },
  ],
};
