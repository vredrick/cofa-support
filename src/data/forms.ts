/** Add a catalog entry here when a new form filler is ready to use. */
export const FORMS = [
  { id: 'passport', title: 'Passport application', description: 'Fill out your FSM passport application. Print it, then sign it in front of a notary.', category: 'Passport', href: '/?form=passport' },
  { id: 'registration', title: 'Voter registration', description: 'Fill out your voter registration application, including the sworn affidavit.', category: 'Voting', href: '/elections/?form=registration' },
  { id: 'absentee', title: 'Absentee ballot application', description: 'Fill out the absentee ballot application.', category: 'Voting', href: '/elections/?form=absentee' },
] as const;
