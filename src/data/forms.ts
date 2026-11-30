/** Add a catalog entry here when a new form filler is ready to use. */
export const FORMS = [
  { id: 'passport', title: 'Passport application', description: 'Apply for or renew your FSM passport. Print it, then sign it in front of a notary.', category: 'Passport', href: '/?form=passport' },
  { id: 'registration', title: 'Voter registration', description: 'Complete the voter registration application and sworn affidavit.', category: 'Voting', href: '/elections/?form=registration' },
  { id: 'absentee', title: 'Absentee ballot application', description: 'Prepare a request for an absentee ballot.', category: 'Voting', href: '/elections/?form=absentee' },
] as const;
