import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { NAME_LIST_SIZE, type NameListQuestion } from '../../types/quiz';

export function NameListGame({ question }: { question: NameListQuestion }) {
    const [revealed, setRevealed] = useState<number[]>([]);

    const revealName = (index: number) => {
        setRevealed((previous) => previous.includes(index) ? previous : [...previous, index]);
    };

    return (
        <div className="w-full flex flex-col items-center gap-8">
            <Card className="bg-paper-dim border-outline p-8 text-center w-full max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold text-earth leading-tight">{question.text}</h2>
            </Card>

            <ol className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-5xl">
                {Array.from({ length: NAME_LIST_SIZE }, (_, index) => {
                    const isRevealed = revealed.includes(index);
                    return (
                        <li key={index}>
                            <button
                                type="button"
                                onClick={() => revealName(index)}
                                aria-label={isRevealed ? `Casella ${index + 1}, rivelata: ${question.names[index]}` : `Rivela casella ${index + 1}`}
                                aria-pressed={isRevealed}
                                className={`min-h-20 w-full border-2 border-outline p-3 font-bold text-earth break-words focus-visible:outline focus-visible:outline-4 focus-visible:outline-grass ${isRevealed ? 'bg-grass/20' : 'bg-sand hover:border-grass'}`}
                            >
                                {isRevealed ? question.names[index] : index + 1}
                            </button>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

export function NameListControls() {
    return <span className="px-3 text-sm text-earth-muted">Seleziona una casella per rivelare il nome</span>;
}
