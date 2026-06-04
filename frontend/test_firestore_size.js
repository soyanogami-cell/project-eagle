import { n2_mock_no1_pool } from './src/data/courses/jlpt_n2/mock_test_no1.js';

const mockTest = n2_mock_no1_pool;
const examQuestions = mockTest.map(q => ({ ...q, examChoices: q.choices || ["1", "2", "3", "4"] }));
const examAnswers = new Array(examQuestions.length).fill(null);

// Simulate the user answering 50 questions
for (let i = 0; i < 50; i++) {
    examAnswers[i] = {
        question: examQuestions[i],
        userAnswer: "1",
        isCorrect: true,
        changed: false,
        previousAnswer: null,
        wasPreviouslyCorrect: false
    };
}

const stateToSave = {
    course: 'jlpt_n2',
    category: 'mock_serious',
    mockType: 'full',
    mockSection: 'full',
    mockVersion: 'no1',
    examQuestions,
    examCurrentIndex: 50,
    examAnswers,
    examTimeLeft: 5000,
    flaggedQuestions: []
};

const jsonStr = JSON.stringify(stateToSave);
console.log("Size in bytes:", Buffer.byteLength(jsonStr, 'utf8'));

// Now simulate answering ALL questions
for (let i = 0; i < examQuestions.length; i++) {
    examAnswers[i] = {
        question: examQuestions[i],
        userAnswer: "1",
        isCorrect: true,
        changed: false,
        previousAnswer: null,
        wasPreviouslyCorrect: false
    };
}

const stateToSaveAll = {
    ...stateToSave,
    examAnswers
};

const jsonStrAll = JSON.stringify(stateToSaveAll);
console.log("Size when ALL answered in bytes:", Buffer.byteLength(jsonStrAll, 'utf8'));
