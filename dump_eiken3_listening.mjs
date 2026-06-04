import fs from 'fs';
import { eiken3_mock1_listening } from './frontend/src/data/courses/eiken_3/mock1_listening.js';

fs.writeFileSync('eiken3_listening.json', JSON.stringify(eiken3_mock1_listening, null, 2), 'utf8');
console.log('Dumped to eiken3_listening.json');
