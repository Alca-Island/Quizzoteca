import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import { MAX_CLUES, type Clue, type CluesQuestion } from '../../types/quiz';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { generateId } from '../../lib/utils';

interface CluesEditorProps {
    question: CluesQuestion;
    onUpdate: (updates: Partial<CluesQuestion>) => void;
}

const inputClassName = 'bg-slate-950 border-slate-800 text-white focus-visible:ring-indigo-500/50 focus-visible:ring-offset-0';

export function CluesEditor({ question, onUpdate }: CluesEditorProps) {
    const clues = question.clues ?? [];
    const canAdd = clues.length < MAX_CLUES;
    const canRemove = clues.length > 1;

    const setClues = (next: Clue[]) => onUpdate({ clues: next });

    const handleAdd = () => {
        if (canAdd) setClues([...clues, { id: generateId(), text: '' }]);
    };

    const handleMove = (index: number, delta: -1 | 1) => {
        const target = index + delta;
        if (target < 0 || target >= clues.length) return;
        const next = [...clues];
        [next[index], next[target]] = [next[target], next[index]];
        setClues(next);
    };

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <label htmlFor={`${question.id}-text`} className="text-sm font-medium text-slate-300">Domanda</label>
                <Input
                    id={`${question.id}-text`}
                    value={question.text}
                    onChange={(e) => onUpdate({ text: e.target.value })}
                    className={inputClassName}
                    placeholder="es. Chi è questo personaggio?"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor={`${question.id}-answer`} className="text-sm font-medium text-slate-300">Soluzione</label>
                <Input
                    id={`${question.id}-answer`}
                    value={question.answer ?? ''}
                    onChange={(e) => onUpdate({ answer: e.target.value })}
                    className={inputClassName}
                    placeholder="Risposta nascosta fino alla rivelazione"
                />
            </div>

            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-300">
                        Indizi <span className="font-mono text-slate-500">{clues.length}/{MAX_CLUES}</span>
                    </span>
                    <Button
                        onClick={handleAdd}
                        disabled={!canAdd}
                        variant="secondary"
                        size="sm"
                        className="gap-2"
                    >
                        <Plus className="size-4" />
                        Aggiungi indizio
                    </Button>
                </div>

                <ol className="space-y-2">
                    {clues.map((clue, index) => (
                        <li key={clue.id} className="flex items-center gap-2">
                            <span className="size-7 flex-none rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
                                {index + 1}
                            </span>
                            <Input
                                value={clue.text}
                                onChange={(e) => setClues(clues.map((c) => (c.id === clue.id ? { ...c, text: e.target.value } : c)))}
                                className={inputClassName}
                                placeholder={`Indizio ${index + 1}`}
                                aria-label={`Testo indizio ${index + 1}`}
                            />
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleMove(index, -1)}
                                disabled={index === 0}
                                aria-label={`Sposta su indizio ${index + 1}`}
                                title="Sposta su"
                                className="flex-none text-slate-400 hover:text-white"
                            >
                                <ChevronUp className="size-4" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleMove(index, 1)}
                                disabled={index === clues.length - 1}
                                aria-label={`Sposta giù indizio ${index + 1}`}
                                title="Sposta giù"
                                className="flex-none text-slate-400 hover:text-white"
                            >
                                <ChevronDown className="size-4" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setClues(clues.filter((c) => c.id !== clue.id))}
                                disabled={!canRemove}
                                aria-label={`Rimuovi indizio ${index + 1}`}
                                title="Rimuovi"
                                className="flex-none text-slate-500 hover:text-red-400"
                            >
                                <Trash2 className="size-4" />
                            </Button>
                        </li>
                    ))}
                </ol>

                {clues.length === 0 && (
                    <p className="text-sm text-slate-500 italic">Nessun indizio: aggiungine almeno uno.</p>
                )}
            </div>
        </div>
    );
}
