import type { ReactNode } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { QUESTION_SET_MAX_SIZE } from '../../types/quiz';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { editorInputClassName } from './editorStyles';

interface QuestionSetEditorProps<T extends { id: string }> {
    questionId: string;
    title: string;
    onTitleChange: (title: string) => void;
    items: T[];
    onItemsChange: (items: T[]) => void;
    createItem: () => T;
    renderItem: (item: T, index: number, update: (updates: Partial<T>) => void) => ReactNode;
}

/** Shared editor for question types made of a list of sub-questions. */
export function QuestionSetEditor<T extends { id: string }>({
    questionId,
    title,
    onTitleChange,
    items,
    onItemsChange,
    createItem,
    renderItem,
}: QuestionSetEditorProps<T>) {
    const canAdd = items.length < QUESTION_SET_MAX_SIZE;
    const canRemove = items.length > 1;

    const updateItem = (id: string, updates: Partial<T>) =>
        onItemsChange(items.map((item) => (item.id === id ? { ...item, ...updates } : item)));

    const handleAdd = () => {
        if (canAdd) onItemsChange([...items, createItem()]);
    };

    const handleRemove = (id: string) => {
        if (canRemove) onItemsChange(items.filter((item) => item.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <label htmlFor={`${questionId}-text`} className="text-sm font-medium text-earth">Titolo</label>
                <Input
                    id={`${questionId}-text`}
                    value={title}
                    onChange={(e) => onTitleChange(e.target.value)}
                    className={editorInputClassName}
                    placeholder="es. Cultura generale"
                />
            </div>

            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-earth">
                        Domande <span className="font-mono text-earth-muted">{items.length}/{QUESTION_SET_MAX_SIZE}</span>
                    </span>
                    <Button onClick={handleAdd} disabled={!canAdd} variant="secondary" size="sm" className="gap-2">
                        <Plus className="size-4" />
                        Aggiungi domanda
                    </Button>
                </div>

                <ol className="space-y-3">
                    {items.map((item, index) => (
                        <li key={item.id} className="flex items-start gap-2 border border-sand bg-paper-dim/40 p-3">
                            <span className="size-8 flex-none rounded-full bg-sand flex items-center justify-center text-sm font-bold text-earth-muted">
                                {index + 1}
                            </span>
                            <div className="flex-1 min-w-0 space-y-2">
                                {renderItem(item, index, (updates) => updateItem(item.id, updates))}
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleRemove(item.id)}
                                disabled={!canRemove}
                                aria-label={`Rimuovi domanda ${index + 1}`}
                                title="Rimuovi"
                                className="flex-none text-earth-muted hover:text-brick"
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
