import type { Question } from './quiz';
import type { PlayerIconId } from '../features/play/playerIcons';

export interface Player {
  id: string;
  name: string;
  score: number;
  iconId?: PlayerIconId;
}

/**
 * Per-question reveal state, reset whenever the presenter changes question.
 * `step` drives progressive content (e.g. clues shown so far);
 * `answerRevealed` is the final reveal toggled by the "Occhio" button.
 */
export interface RevealState {
  step: number;
  answerRevealed: boolean;
}

export const INITIAL_REVEAL_STATE: RevealState = { step: 0, answerRevealed: false };

export type RevealUpdater = (update: (prev: RevealState) => RevealState) => void;

export interface QuestionGameProps<Q extends Question> {
  question: Q;
  reveal: RevealState;
}

export interface QuestionControlsProps<Q extends Question> {
  question: Q;
  reveal: RevealState;
  onRevealChange: RevealUpdater;
}

export interface GameSessionState {
  sessionId: string;
  quizId: string;
  players: Player[];
  activeSectionId: string | null;
  startTime: number;
  lastActive: number;
}
