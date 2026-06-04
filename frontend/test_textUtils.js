import { renderGrammarColoredText } from './src/utils/textUtils.js';
import ReactDOMServer from 'react-dom/server';

const reactElement = renderGrammarColoredText("件名：有給休暇申請方法の変更について", false, false, [], false);
console.log(JSON.stringify(reactElement, null, 2));
