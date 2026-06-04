import { n2_mock_no1_pool } from './data/courses/jlpt_n2/mock_test_no1.js';
import { checkAnswerCore, generateChoicesHelper } from './utils/quizLogic.js';

test('N2 Mock Exam Quiz Logic does not crash and evaluates correctly', () => {
    let crashCount = 0;
    let falseNegativeCount = 0;

    for (let i = 0; i < n2_mock_no1_pool.length; i++) {
        const q = n2_mock_no1_pool[i];
        // Test ALL questions to hunt for any buggy logic!
        const mockQ = { ...q, mode: q.mode || 'JP_TO_EN', examMode: q.examMode || (q.type?.startsWith('listening') || q.examSection === 'LISTENING' ? 'LISTENING' : 'NORMAL') };
        
        let choices = generateChoicesHelper(mockQ, mockQ.mode, n2_mock_no1_pool);
        let correctFound = false;
        
        // If choices is undefined or empty, the question is definitely buggy
        if (!choices || choices.length === 0) {
            console.error(`Q${i+1} (${q.id}): NO CHOICES GENERATED!`);
            falseNegativeCount++;
            continue;
        }

        for (const choice of choices) {
            const { isCorrect } = checkAnswerCore(choice, mockQ, null);
            if (isCorrect) correctFound = true;
        }
        
        if (!correctFound) {
            console.error(`Q${i+1} (${q.id}): NO CORRECT ANSWER FOUND!`);
            falseNegativeCount++;
        }
    }
    
    expect(falseNegativeCount).toBe(0);
});
