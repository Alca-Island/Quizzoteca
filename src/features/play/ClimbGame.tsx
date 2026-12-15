import { useState } from 'react';
import { Timer } from 'lucide-react';
import type { ClimbQuestion } from '../../types/quiz';
import { Card } from '../../components/ui/card';
import { useCountdown } from '../../hooks/useCountdown';

export function ClimbGame({ question }: { question: ClimbQuestion }) {
    const rows = question.rows ?? [];
    const [revealed, setRevealed] = useState<ReadonlySet<string>>(new Set());
    const [activeRowId, setActiveRowId] = useState<string | null>(null);
    const countdown = useCountdown();

    const revealRow = (id: string, seconds: number) => {
        if (revealed.has(id)) return;
        setRevealed((previous) => new Set(previous).add(id));
        setActiveRowId(id);
        countdown.start(seconds);
    };

    return (
        <div className="w-full flex flex-col items-center gap-8">
            <Card className="bg-paper-dim border-outline p-8 text-center w-full max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold text-earth leading-tight">{question.text}</h2>
            </Card>

            <ol className="w-full max-w-3xl flex flex-col gap-2">
                {rows.map((row, index) => {
                    const isRevealed = revealed.has(row.id);
                    const isActive = activeRowId === row.id;
                    const timeUp = isActive && !countdown.isRunning && row.timeSeconds > 0;
                    return (
                        <li key={row.id}>
                            <button
                                type="button"
                                onClick={() => revealRow(row.id, row.timeSeconds)}
                                aria-label={isRevealed ? `Riga ${index + 1}, rivelata: ${row.text}` : `Rivela riga ${index + 1}`}
                                aria-pressed={isRevealed}
                                className={`w-full min-h-14 flex items-center gap-4 border-2 px-4 py-2 text-left font-bold text-earth focus-visible:outline focus-visible:outline-4 focus-visible:outline-grass ${isActive ? 'border-ochre' : 'border-outline'} ${isRevealed ? 'bg-grass/20 cursor-default' : 'bg-sand hover:border-grass'}`}
                            >
                                <span className="size-9 flex-none rounded-full bg-paper border border-outline flex items-center justify-center">
                                    {index + 1}
                                </span>
                                <span className="flex-1 min-w-0 text-xl break-words">{isRevealed ? row.text : ''}</span>
                                {isActive && row.timeSeconds > 0 && (
                                    <span
                                        aria-live="polite"
                                        className={`flex items-center gap-1 font-mono text-lg ${timeUp ? 'text-brick' : 'text-earth'}`}
                                    >
                                        <Timer className="size-4" />
                                        {timeUp ? 'Tempo!' : `${countdown.remaining}s`}
                                    </span>
                                )}
                                <span className="flex-none px-2 py-1 bg-ochre/20 border border-ochre/40 text-sm">{row.points} pt</span>
                            </button>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

export function ClimbControls() {
    return <span className="px-3 text-sm text-earth-muted">Clicca una riga per rivelarla e avviare il suo timer</span>;
}
