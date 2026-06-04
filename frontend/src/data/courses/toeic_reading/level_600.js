// Sample Data for Level 600

export const part5_unit1 = [
    {
        id: 'toeic_600_p5_1',
        type: 'toeic_part5',
        question: 'Applicants must submit their resumes ______ July 15th to be considered for the position.',
        options: ['by', 'until', 'at', 'in'],
        correct: 'by',
        timeLimit: 20,
        explanation: '"By" is used to indicate a deadline.'
    }
];

export const part6_unit1 = [
    {
        id: 'toeic_600_p6_1',
        type: 'toeic_part6',
        passage: 'To: All Staff\nFrom: IT Support\n\nPlease be advised that the main server will be ______ for maintenance this weekend. [blank_1] \n\nWe apologize for the inconvenience.',
        blanks: [
            {
                id: 'blank_1',
                options: ['down', 'up', 'over', 'out'],
                correct: 'down',
                explanation: '"Down for maintenance" is a common phrase indicating a system is offline.'
            }
        ]
    }
];

export const part7_unit1 = [
    {
        id: 'toeic_600_p7_1',
        type: 'toeic_part7',
        passage: 'Global Tech Conference 2024\n\nJoin us for the premier technology event of the year. This three-day conference will feature keynote speeches from industry leaders, interactive workshops, and extensive networking opportunities. Early bird registration ends on September 1st. Regular tickets will be available until the event date or until sold out.',
        questions: [
            {
                q_id: 'q1',
                question: 'When does the early bird registration end?',
                options: ['August 1st', 'September 1st', 'During the event', 'It never ends'],
                correct: 'September 1st',
                evidenceText: 'Early bird registration ends on September 1st.',
                explanation: 'The text clearly mentions the deadline as September 1st.'
            }
        ]
    }
];
