import { MULTI_ANSWER_OPTION_COUNT, type MultiAnswerItem, type SimpleQuestionItem } from '../../types/quiz';
import type { RevealState } from '../../types/game';
import { generateId } from '../../lib/utils';

/** Index of the sub-question currently shown in play mode, clamped to the available items. */
export const getCurrentItemIndex = (reveal: RevealState, itemCount: number) =>
    Math.max(0, Math.min(reveal.step, itemCount - 1));

export const createSimpleQuestionItem = (): SimpleQuestionItem => ({ id: generateId(), question: '', answer: '' });

export const createMultiAnswerItem = (): MultiAnswerItem => ({
    id: generateId(),
    question: '',
    options: Array.from({ length: MULTI_ANSWER_OPTION_COUNT }, () => ''),
    correctIndex: 0,
});
