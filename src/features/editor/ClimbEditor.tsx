import { useState } from 'react';
import { Timer } from 'lucide-react';
import type { ClimbQuestion, ClimbRow } from '../../types/quiz';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

interface ClimbEditorProps {
    question: ClimbQuestion;
    onUpdate: (updates: Partial<ClimbQuestion>) => void;
}

const inputClassName = 'bg-paper border-sand text-earth focus-visible:ring-grass/50 focus-visible:ring-offset-0';

const toNonNegativeInt = (value: string) => Math.max(0, Math.floor(Number(value) || 0));

export function ClimbEditor({ question, onUpdate }: ClimbEditorProps) {
    const rows = question.rows ?? [];
    const [bulkSeconds, setBulkSeconds] = useState(rows[0]?.timeSeconds ?? 30);

    const updateRow = (id: string, updates: Partial<ClimbRow>) =>
        onUpdate({ rows: rows.map((row) => (row.id === id ? { ...row, ...updates } : row)) });

    const applyTimeToAll = () => onUpdate({ rows: rows.map((row) => ({ ...row, timeSeconds: bulkSeconds })) });

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <label htmlFor={`${question.id}-text`} className="text-sm font-medium text-earth">Domanda</label>
                <Input
                    id={`${question.id}-text`}
                    value={question.text}
                    onChange={(e) => onUpdate({ text: e.target.value })}
                    className={inputClassName}
                    placeholder="es. Scala i Pokémon dal più leggero al più pesante"
                />
            </div>

            <div className="flex flex-wrap items-end gap-2">
                <div className="space-y-2">
                    <label htmlFor={`${question.id}-bulk-time`} className="text-sm font-medium text-earth">Timer per tutte le righe (secondi)</label>
                    <Input
                        id={`${question.id}-bulk-time`}
                        type="number"
                        min={0}
                        value={bulkSeconds}
                        onChange={(e) => setBulkSeconds(toNonNegativeInt(e.target.value))}
                        className={`${inputClassName} w-32`}
                    />
                </div>
                <Button onClick={applyTimeToAll} variant="secondary" className="gap-2">
                    <Timer className="size-4" />
                    Applica a tutte
                </Button>
            </div>

            <div className="space-y-3">
                <div className="grid grid-cols-[2rem_1fr_6rem_6rem] gap-2 text-xs font-medium text-earth-muted">
                    <span />
                    <span>Testo</span>
                    <span>Secondi</span>
                    <span>Punti</span>
                </div>
                <ol className="space-y-2">
                    {rows.map((row, index) => (
                        <li key={row.id} className="grid grid-cols-[2rem_1fr_6rem_6rem] items-center gap-2">
                            <span className="size-8 rounded-full bg-sand flex items-center justify-center text-sm font-bold text-earth-muted">
                                {index + 1}
                            </span>
                            <Input
                                value={row.text}
                                onChange={(e) => updateRow(row.id, { text: e.target.value })}
                                className={inputClassName}
                                placeholder={`Riga ${index + 1}`}
                                aria-label={`Testo riga ${index + 1}`}
                            />
                            <Input
                                type="number"
                                min={0}
                                value={row.timeSeconds}
                                onChange={(e) => updateRow(row.id, { timeSeconds: toNonNegativeInt(e.target.value) })}
                                className={inputClassName}
                                aria-label={`Secondi riga ${index + 1}`}
                            />
                            <Input
                                type="number"
                                min={0}
                                value={row.points}
                                onChange={(e) => updateRow(row.id, { points: toNonNegativeInt(e.target.value) })}
                                className={inputClassName}
                                aria-label={`Punti riga ${index + 1}`}
                            />
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}
