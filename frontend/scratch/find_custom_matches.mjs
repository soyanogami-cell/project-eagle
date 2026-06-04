import { n2_mock_no1_pool } from '../src/data/courses/jlpt_n2/mock_test_no1.js';
import { n2_mock_no2_pool } from '../src/data/courses/jlpt_n2/mock_test_no2.js';
import { n2_mock_no3_pool } from '../src/data/courses/jlpt_n2/mock_test_no3.js';
import { n2_mock_no4_pool } from '../src/data/courses/jlpt_n2/mock_test_no4.js';

import { listeningQuickResponseData } from '../src/data/courses/jlpt_n2/listening_quick_response_custom.js';
import { listeningTaskData } from '../src/data/courses/jlpt_n2/listening_task_custom.js';
import { listeningPointData } from '../src/data/courses/jlpt_n2/listening_point_custom.js';
import { listeningOverviewData } from '../src/data/courses/jlpt_n2/listening_overview_custom.js';
import { listeningExpressionData } from '../src/data/courses/jlpt_n2/listening_expression_custom.js';

const getNormalizedText = (q) => {
    let rawText = '';
    if (q.display) {
        rawText = q.display;
    } else if (q.passage) {
        rawText = q.passage;
    } else if (q.question) {
        rawText = q.question;
    } else if (q.tts) {
        rawText = q.tts;
    } else if (q.script) {
        rawText = Array.isArray(q.script) ? q.script.map(s => s.text).join('') : JSON.stringify(q.script);
    }
    return rawText
        .replace(/[\s\r\n\t]/g, '')
        .replace(/[（）()［］[\]{}｛｝___＿]/g, '')
        .replace(/[、。！？!?]/g, '');
};

const runAudit = () => {
    // 全ての模擬試験の聴解問題をプール
    const allMocks = [
        { name: 'No.1', pool: n2_mock_no1_pool },
        { name: 'No.2', pool: n2_mock_no2_pool },
        { name: 'No.3', pool: n2_mock_no3_pool },
        { name: 'No.4', pool: n2_mock_no4_pool }
    ];
    
    const mockMap = new Map();
    allMocks.forEach(m => {
        m.pool.forEach(q => {
            if (q.type && q.type.startsWith('listening')) {
                mockMap.set(getNormalizedText(q), { mockName: m.name, q });
            }
        });
    });
    
    const customDatasets = [
        { name: 'QuickResponse', data: listeningQuickResponseData },
        { name: 'Task', data: listeningTaskData },
        { name: 'Point', data: listeningPointData },
        { name: 'Overview', data: listeningOverviewData },
        { name: 'Expression', data: listeningExpressionData }
    ];
    
    customDatasets.forEach(ds => {
        console.log(`\n=== Auditing Dataset: ${ds.name} (Size: ${ds.data.length}) ===`);
        let usedCount = 0;
        let unusedCount = 0;
        
        const unusedList = [];
        
        ds.data.forEach(q => {
            const norm = getNormalizedText(q);
            if (mockMap.has(norm)) {
                const match = mockMap.get(norm);
                // console.log(`[USED] ${q.id} is used in ${match.mockName} (ID: ${match.q.id})`);
                usedCount++;
            } else {
                unusedList.push(q);
                unusedCount++;
            }
        });
        
        console.log(`  - Used in mock tests: ${usedCount}`);
        console.log(`  - Unused (Available): ${unusedCount}`);
        
        if (unusedList.length > 0) {
            console.log(`  - Sample Unused IDs (up to 5):`, unusedList.slice(0, 5).map(u => u.id));
        }
    });
};

runAudit();
