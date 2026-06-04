// Sample Data for Level 700

export const part5_unit1 = [
    {
        id: 'toeic_700_p5_1',
        type: 'toeic_part5',
        question: 'The CEO ______ that the merger will significantly increase the company\'s market share.',
        options: ['predicts', 'predict', 'predicted', 'predicting'],
        correct: 'predicts',
        timeLimit: 20,
        explanation: 'Present tense singular active verb is appropriate here for a general statement.'
    }
];

export const part6_unit1 = [
    {
        id: 'toeic_700_p6_1',
        type: 'toeic_part6',
        passage: 'Dear Customer,\n\nWe regret to inform you that the item you ordered is currently out of stock. [blank_1] \n\nWe will ship it as soon as it becomes available.',
        blanks: [
            {
                id: 'blank_1',
                options: ['However', 'Therefore', 'Moreover', 'Furthermore'],
                correct: 'However',
                explanation: '"However" is used to introduce a contrasting or mitigating statement.'
            }
        ]
    }
];

export const part7_unit1 = [
    {
        id: 'toeic_700_p7_1',
        type: 'toeic_part7',
        passage: 'To: Marketing Team\nFrom: Sarah Jenkins, Director\nDate: October 12\nSubject: Q4 Campaign Focus\n\nOur upcoming Q4 marketing campaign will primarily focus on our new line of eco-friendly home appliances. It is crucial that all promotional materials highlight the energy-saving features of these products, as our recent market research indicates this is a top priority for our target demographic.',
        questions: [
            {
                q_id: 'q1',
                question: 'What is the main focus of the Q4 campaign?',
                options: ['Smartphones', 'Eco-friendly home appliances', 'Financial services', 'Used cars'],
                correct: 'Eco-friendly home appliances',
                evidenceText: 'Our upcoming Q4 marketing campaign will primarily focus on our new line of eco-friendly home appliances.',
                explanation: 'The memo explicitly states the focus is on the new line of eco-friendly home appliances.'
            }
        ]
    }
];
