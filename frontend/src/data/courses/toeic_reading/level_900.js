// Sample Data for Level 900

export const part5_unit1 = [
    {
        id: 'toeic_900_p5_1',
        type: 'toeic_part5',
        question: 'The management board concluded that ______ action was necessary to mitigate the risks associated with the volatile market.',
        options: ['expeditious', 'expedite', 'expedition', 'expediently'],
        correct: 'expeditious',
        timeLimit: 20,
        explanation: 'An adjective is needed to modify the noun "action". "Expeditious" means fast and efficient.'
    }
];

export const part6_unit1 = [
    {
        id: 'toeic_900_p6_1',
        type: 'toeic_part6',
        passage: 'The proposed amendments to the bylaws were met with significant ______ during the annual general meeting. [blank_1] Several shareholders argued that the changes would dilute their voting power.',
        blanks: [
            {
                id: 'blank_1',
                options: ['approbation', 'opposition', 'indifference', 'concord'],
                correct: 'opposition',
                explanation: '"Opposition" fits the context of shareholders arguing against the changes.'
            }
        ]
    }
];

export const part7_unit1 = [
    {
        id: 'toeic_900_p7_1',
        type: 'toeic_part7',
        passage: 'Memorandum\n\nTo: Department Heads\nFrom: Executive Committee\n\nIn light of recent fiscal constraints, all discretionary spending must be curtailed effectively immediately. Any expenditures exceeding $500 require pre-approval from the CFO. This stringent measure is temporary, intended to buffer the company against unforeseen economic downturns projected for the upcoming fiscal cycle. We anticipate revisiting this policy upon the release of the Q2 earnings report.',
        questions: [
            {
                q_id: 'q1',
                question: 'When is the policy expected to be reviewed?',
                options: ['Immediately', 'After Q1', 'Upon the release of the Q2 earnings report', 'Never'],
                correct: 'Upon the release of the Q2 earnings report',
                evidenceText: 'We anticipate revisiting this policy upon the release of the Q2 earnings report.',
                explanation: 'The memo concludes by stating the policy will be revisited upon the release of the Q2 earnings report.'
            }
        ]
    }
];
