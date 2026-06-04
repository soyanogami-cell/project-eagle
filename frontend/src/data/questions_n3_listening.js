// JLPT N3 Listening - The Golden Ratio Data (180 questions)
// Category 1: Task Comprehension (30 items)
import { n3_listening_task as custom_task } from './courses/jlpt_n3/listening_task_custom.js';
import { listeningOverviewData } from './courses/jlpt_n3/listening_overview_custom.js';

export const n3_listening_task = custom_task;

// Category 2: Point Comprehension (30 items)
import { n3_listening_point as custom_point } from './courses/jlpt_n3/listening_point_custom.js';
export const n3_listening_point = custom_point;

// Category 3: Summary Comprehension (20 items)
export const n3_listening_summary = listeningOverviewData;

// Category 4: Utterance Expressions (40 items)
import { listeningExpressionData } from './courses/jlpt_n3/listening_expression_custom.js';
export const n3_listening_expression = listeningExpressionData;

// Category 5: Quick Response (60 items)
import { listeningQuickResponseData } from "./courses/jlpt_n3/listening_quick_response_custom.js";
export const n3_listening_quick = listeningQuickResponseData;
