import type { Question, Quiz, QuizSection } from '../types/quiz';

const QUIZ_FILE_FORMAT = 'quizzoteca-quiz';
const QUIZ_FILE_VERSION = 1;

export type ImportedQuiz = Pick<Quiz, 'title' | 'description' | 'sections'>;

interface QuizFile {
  format: typeof QUIZ_FILE_FORMAT;
  version: number;
  quiz: ImportedQuiz;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

// Only the structure is checked; unknown question types are handled gracefully by the registry.
const isQuestion = (value: unknown): value is Question =>
  isRecord(value) && typeof value.id === 'string' && typeof value.type === 'string';

const isSection = (value: unknown): value is QuizSection =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.title === 'string' &&
  Array.isArray(value.questions) &&
  value.questions.every(isQuestion);

const toFileName = (title: string) =>
  `${title.trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '') || 'quiz'}.quizzoteca.json`;

export function downloadQuizFile(quiz: Quiz) {
  const file: QuizFile = {
    format: QUIZ_FILE_FORMAT,
    version: QUIZ_FILE_VERSION,
    quiz: { title: quiz.title, description: quiz.description, sections: quiz.sections },
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(file, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = toFileName(quiz.title);
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

/** Parses an exported quiz file. Throws an Error with a user-facing message when the file is invalid. */
export function parseQuizFile(text: string): ImportedQuiz {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('Il file non è un JSON valido.');
  }

  if (!isRecord(data) || data.format !== QUIZ_FILE_FORMAT || !isRecord(data.quiz)) {
    throw new Error('Il file non è un quiz esportato da Quizzoteca.');
  }
  if (typeof data.version !== 'number' || data.version > QUIZ_FILE_VERSION) {
    throw new Error("Il file è stato creato con una versione più recente dell'app.");
  }

  const { title, description, sections } = data.quiz;
  if (typeof title !== 'string' || !Array.isArray(sections) || !sections.every(isSection)) {
    throw new Error('Il contenuto del quiz è danneggiato.');
  }

  return { title, description: typeof description === 'string' ? description : '', sections };
}
