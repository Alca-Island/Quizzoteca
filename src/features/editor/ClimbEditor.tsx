import { useState } from 'react';
import { Plus, Timer, Trash2 } from 'lucide-react';
import { CLIMB_MAX_ROW_COUNT, type ClimbQuestion, type ClimbRow } from '../../types/quiz';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { generateId } from '../../lib/utils';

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

    const canAdd = rows.length < CLIMB_MAX_ROW_COUNT;
    const canRemove = rows.length > 1;

    const addRow = () => {
        if (!canAdd) return;
        const last = rows[rows.length - 1];
        onUpdate({
            rows: [...rows, { id: generateId(), text: '', timeSeconds: last?.timeSeconds ?? bulkSeconds, points: rows.length + 1 }],
        });
    };

    const removeRow = (id: string) => {
        if (canRemove) onUpdate({ rows: rows.filter((row) => row.id !== id) });
    };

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
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-earth">
                        Righe <span className="font-mono text-earth-muted">{rows.length}/{CLIMB_MAX_ROW_COUNT}</span>
                    </span>
                    <Button onClick={addRow} disabled={!canAdd} variant="secondary" size="sm" className="gap-2">
                        <Plus className="size-4" />
                        Aggiungi riga
                    </Button>
                </div>
                <div className="grid grid-cols-[2rem_1fr_6rem_6rem_2.5rem] gap-2 text-xs font-medium text-earth-muted">
                    <span />
                    <span>Testo</span>
                    <span>Secondi</span>
                    <span>Punti</span>
                    <span />
                </div>
                <ol className="space-y-2">
                    {rows.map((row, index) => (
                        <li key={row.id} className="grid grid-cols-[2rem_1fr_6rem_6rem_2.5rem] items-center gap-2">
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
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeRow(row.id)}
                                disabled={!canRemove}
                                aria-label={`Rimuovi riga ${index + 1}`}
                                title="Rimuovi"
                                className="text-earth-muted hover:text-brick"
                            >
                                <Trash2 className="size-4" />
                            </Button>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}
