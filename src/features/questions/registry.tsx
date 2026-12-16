import type { ComponentType, ReactNode } from 'react';
import type { Question, QuestionOfType, QuestionType } from '../../types/quiz';
import { NAME_LIST_DEFAULT_SIZE, CLIMB_DEFAULT_ROW_COUNT, QUESTION_SET_DEFAULT_SIZE } from '../../types/quiz';
import type { QuestionControlsProps, QuestionGameProps } from '../../types/game';
import { generateId } from '../../lib/utils';
import { AVAILABLE_MAPS } from '../../utils/mapImages';
import { MinefieldEditor } from '../editor/MinefieldEditor';
import { GuessFusionEditor } from '../editor/GuessFusionEditor';
import { MapEditor } from '../editor/MapEditor';
import { CluesEditor } from '../editor/CluesEditor';
import { MinefieldGame } from '../play/MinefieldGame';
import { GuessFusionGame } from '../play/GuessFusionGame';
import { MapGame } from '../play/MapGame';
import { CluesControls, CluesGame } from '../play/CluesGame';
import { GuessSongEditor } from '../editor/GuessSongEditor';
import { GuessSongControls, GuessSongGame } from '../play/GuessSongGame';
import { NameListEditor } from '../editor/NameListEditor';
import { NameListControls, NameListGame } from '../play/NameListGame';
import { ClimbEditor } from '../editor/ClimbEditor';
import { ClimbControls, ClimbGame } from '../play/ClimbGame';
import { SimpleQuestionsEditor } from '../editor/SimpleQuestionsEditor';
import { SimpleQuestionsControls, SimpleQuestionsGame } from '../play/SimpleQuestionsGame';
import { MultiAnswerEditor } from '../editor/MultiAnswerEditor';
import { MultiAnswerControls, MultiAnswerGame } from '../play/MultiAnswerGame';
import { createMultiAnswerItem, createSimpleQuestionItem } from './questionSetItems';

const DEFAULT_CLIMB_SECONDS = 30;

export interface QuestionTypeDefinition<Q extends Question> {
  /** Label shown in the editor "add question" buttons. */
  label: string;
  createDefault: () => Omit<Q, 'id'>;
  Editor: ComponentType<{ question: Q; onUpdate: (updates: Partial<Q>) => void }>;
  renderGame: (props: QuestionGameProps<Q>) => ReactNode;
  /** Type-specific session controls. When provided they replace the generic "Occhio" toggle. */
  Controls?: ComponentType<QuestionControlsProps<Q>>;
  /** Label for the session navigation dropdown; defaults to the question text. */
  getNavLabel?: (question: Q) => string;
}

// Mapped over QuestionType: adding a new type without registering it here is a compile error.
type QuestionRegistry = { [T in QuestionType]: QuestionTypeDefinition<QuestionOfType<T>> };

export const QUESTION_TYPES: QuestionRegistry = {
  MINEFIELD: {
    label: 'Campo Minato',
    createDefault: () => ({
      type: 'MINEFIELD',
      text: 'New Minefield',
      timeLimit: 60,
      grid: Array.from({ length: 20 }, (_, i) => ({
        id: generateId(),
        index: i,
        hiddenType: 'TEXT' as const,
        hiddenContent: '',
      })),
    }),
    Editor: MinefieldEditor,
    renderGame: ({ question, reveal }) => <MinefieldGame question={question} isRevealed={reveal.answerRevealed} />,
  },
  GUESS_FUSION: {
    label: 'Guess Fusion',
    createDefault: () => ({
      type: 'GUESS_FUSION',
      text: 'Who is fused?',
      timeLimit: 30,
      imageUrl: '',
      answer1: '',
      answer2: '',
    }),
    Editor: GuessFusionEditor,
    renderGame: ({ question, reveal }) => <GuessFusionGame question={question} isRevealed={reveal.answerRevealed} />,
  },
  MAP: {
    label: 'Mappa',
    createDefault: () => ({
      type: 'MAP',
      text: 'New Map Question',
      timeLimit: 0,
      mapImageUrl: '',
      pins: [],
    }),
    Editor: MapEditor,
    renderGame: ({ question, reveal }) => <MapGame question={question} isRevealed={reveal.answerRevealed} />,
    getNavLabel: (question) => AVAILABLE_MAPS.find((m) => m.url === question.mapImageUrl)?.name || 'Mappa',
  },
  CLUES: {
    label: 'Indizi',
    createDefault: () => ({
      type: 'CLUES',
      text: 'Nuova domanda a indizi',
      timeLimit: 0,
      answer: '',
      clues: [{ id: generateId(), text: '' }],
    }),
    Editor: CluesEditor,
    renderGame: (props) => <CluesGame {...props} />,
    Controls: CluesControls,
  },
  GUESS_SONG: {
    label: 'Guess the Song',
    createDefault: () => ({
      type: 'GUESS_SONG',
      text: 'Che canzone è?',
      timeLimit: 0,
      youtubeUrl: '',
      answer: '',
    }),
    Editor: GuessSongEditor,
    renderGame: (props) => <GuessSongGame {...props} />,
    Controls: GuessSongControls,
  },
  NAME_LIST: {
    label: 'NameList',
    createDefault: () => ({
      type: 'NAME_LIST',
      text: 'Nuova lista di nomi',
      timeLimit: 0,
      names: Array.from({ length: NAME_LIST_DEFAULT_SIZE }, () => ''),
    }),
    Editor: NameListEditor,
    renderGame: ({ question }) => <NameListGame question={question} />,
    Controls: NameListControls,
  },
  CLIMB: {
    label: 'Climb',
    createDefault: () => ({
      type: 'CLIMB',
      text: 'Nuova scalata',
      timeLimit: 0,
      rows: Array.from({ length: CLIMB_DEFAULT_ROW_COUNT }, (_, i) => ({
        id: generateId(),
        text: '',
        timeSeconds: DEFAULT_CLIMB_SECONDS,
        points: i + 1,
      })),
    }),
    Editor: ClimbEditor,
    renderGame: ({ question }) => <ClimbGame question={question} />,
    Controls: ClimbControls,
  },
  SIMPLE_QUESTIONS: {
    label: 'Domande Semplici',
    createDefault: () => ({
      type: 'SIMPLE_QUESTIONS',
      text: 'Domande semplici',
      timeLimit: 0,
      items: Array.from({ length: QUESTION_SET_DEFAULT_SIZE }, createSimpleQuestionItem),
    }),
    Editor: SimpleQuestionsEditor,
    renderGame: (props) => <SimpleQuestionsGame {...props} />,
    Controls: SimpleQuestionsControls,
  },
  MULTI_ANSWER: {
    label: 'Risposta Multipla',
    createDefault: () => ({
      type: 'MULTI_ANSWER',
      text: 'Risposta multipla',
      timeLimit: 0,
      items: Array.from({ length: QUESTION_SET_DEFAULT_SIZE }, createMultiAnswerItem),
    }),
    Editor: MultiAnswerEditor,
    renderGame: (props) => <MultiAnswerGame {...props} />,
    Controls: MultiAnswerControls,
  },
};

export const QUESTION_TYPE_ORDER = Object.keys(QUESTION_TYPES) as QuestionType[];

/**
 * Looks up the definition for a stored question. Returns undefined for unknown
 * types (e.g. corrupted or newer localStorage data) so callers can degrade gracefully.
 */
export function getQuestionDefinition(question: Question): QuestionTypeDefinition<Question> | undefined {
  // TS can't correlate `question.type` with the matching registry entry, hence the widening cast.
  return (QUESTION_TYPES as unknown as Partial<Record<string, QuestionTypeDefinition<Question>>>)[question.type];
}

export function getQuestionDefinitionByType(type: QuestionType): QuestionTypeDefinition<Question> {
  return QUESTION_TYPES[type] as unknown as QuestionTypeDefinition<Question>;
}
