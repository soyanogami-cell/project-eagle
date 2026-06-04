// Sample Data for Level 800

export const part5_unit1 = [
    {
        id: 'toeic_800_p5_1',
        type: 'toeic_part5',
        question: '______ the difficult economic conditions, the corporation managed to achieve a record profit this quarter.',
        options: ['Despite', 'Although', 'Even though', 'While'],
        correct: 'Despite',
        timeLimit: 20,
        explanation: '"Despite" is a preposition and must be followed by a noun phrase, whereas the others require a clause.'
    }
];

export const part6_unit1 = [
    {
        id: 'toeic_800_p6_1',
        type: 'toeic_part6',
        passage: 'As part of our commitment to sustainability, we are implementing a new recycling program. All staff are ______ required to separate their waste into designated bins. [blank_1] Failure to comply may result in a formal warning.',
        blanks: [
            {
                id: 'blank_1',
                options: ['henceforth', 'previously', 'seldom', 'rarely'],
                correct: 'henceforth',
                explanation: '"Henceforth" means from this time on, fitting the context of implementing a new program.'
            }
        ]
    }
];

export const part7_unit1 = [
    {
        id: 'toeic_800_p7_1',
        type: 'toeic_part7',
        passage: 'Press Release: Nexus Technologies Acquires Synergist AI\n\nSilicon Valley-based Nexus Technologies announced today the completion of its acquisition of Synergist AI, a leading developer of predictive analytics software. The $2.5 billion deal is expected to close in the third quarter, subject to regulatory approvals. This acquisition will allow Nexus to integrate advanced AI capabilities into its existing enterprise software suite.',
        questions: [
            {
                q_id: 'q1',
                question: 'What is the anticipated timeframe for the deal to close?',
                options: ['First quarter', 'Second quarter', 'Third quarter', 'Fourth quarter'],
                correct: 'Third quarter',
                evidenceText: 'The $2.5 billion deal is expected to close in the third quarter',
                explanation: 'The text states the deal is expected to close in the third quarter.'
            }
        ]
    }
];
