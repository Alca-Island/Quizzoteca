import { useState } from 'react';
import { Check, X } from 'lucide-react';
import type { MultiAnswerQuestion } from '../../types/quiz';
import type { QuestionControlsProps, QuestionGameProps } from '../../types/game';
import { Card } from '../../components/ui/card';
import { getCurrentItemIndex } from '../questions/questionSetItems';
import { QuestionSetNavigator } from './QuestionSetNavigator';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const optionStateClassName = {
    idle: 'bg-sand border-outline text-earth hover:border-grass',
    correct: 'bg-linear-to-br from-grass/50 to-grass/10 border-grass text-grass-dark',
    wrong: 'bg-linear-to-br from-brick/50 to-brick/10 border-brick text-brick-dark',
} as const;

export function MultiAnswerGame({ question, reveal }: QuestionGameProps<MultiAnswerQuestion>) {
    const items = question.items ?? [];
    const item = items[getCurrentItemIndex(reveal, items.length)];
    // Picked option indexes per sub-question, kept while navigating back and forth.
    const [picked, setPicked] = useState<Readonly<Record<string, readonly number[]>>>({});

    if (!item) {
        return <p className="text-center text-earth-muted italic">Nessuna domanda.</p>;
    }

    const pickedForItem = picked[item.id] ?? [];

    const pick = (optionIndex: number) => {
        if (pickedForItem.includes(optionIndex)) return;
        setPicked((prev) => ({ ...prev, [item.id]: [...(prev[item.id] ?? []), optionIndex] }));
    };

    return (
        <div className="w-full flex flex-col items-center gap-8">
            <p className="text-sm uppercase tracking-wider text-earth-muted">{question.text}</p>

            <Card className="bg-paper-dim border-outline p-8 text-center w-full max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold text-earth leading-tight break-words">{item.question}</h2>
            </Card>

            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-4xl">
                {item.options.map((option, optionIndex) => {
                    const isPicked = pickedForItem.includes(optionIndex);
                    const isCorrect = optionIndex === item.correctIndex;
                    const state = !isPicked ? 'idle' : isCorrect ? 'correct' : 'wrong';
                    return (
                        <li key={optionIndex}>
                            <button
                                type="button"
                                onClick={() => pick(optionIndex)}
                                aria-pressed={isPicked}
                                aria-label={`Risposta ${OPTION_LETTERS[optionIndex] ?? optionIndex + 1}: ${option}${isPicked ? (isCorrect ? ', corretta' : ', errata') : ''}`}
                                className={`w-full min-h-20 flex items-center gap-4 border-2 px-4 py-3 text-left text-xl font-bold transition-colors duration-300 focus-visible:outline focus-visible:outline-4 focus-visible:outline-grass ${optionStateClassName[state]} ${isPicked ? 'cursor-default' : ''}`}
                            >
                                <span className="size-10 flex-none rounded-full bg-paper border border-outline text-earth flex items-center justify-center">
                                    {OPTION_LETTERS[optionIndex] ?? optionIndex + 1}
                                </span>
                                <span className="flex-1 min-w-0 break-words">{option}</span>
                                {state === 'correct' && <Check className="size-6 flex-none" aria-hidden />}
                                {state === 'wrong' && <X className="size-6 flex-none" aria-hidden />}
                            </button>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

export function MultiAnswerControls({ question, reveal, onRevealChange }: QuestionControlsProps<MultiAnswerQuestion>) {
    return <QuestionSetNavigator itemCount={question.items?.length ?? 0} reveal={reveal} onRevealChange={onRevealChange} />;
}
