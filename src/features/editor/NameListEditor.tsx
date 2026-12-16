import { Plus, Trash2 } from 'lucide-react';
import { NAME_LIST_MAX_SIZE, type NameListQuestion } from '../../types/quiz';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

interface NameListEditorProps {
    question: NameListQuestion;
    onUpdate: (updates: Partial<NameListQuestion>) => void;
}

const inputClassName = 'bg-paper border-sand text-earth focus-visible:ring-grass/50 focus-visible:ring-offset-0';

export function NameListEditor({ question, onUpdate }: NameListEditorProps) {
    const names = question.names ?? [];
    const canAdd = names.length < NAME_LIST_MAX_SIZE;
    const canRemove = names.length > 1;

    const handleNameChange = (index: number, value: string) =>
        onUpdate({ names: names.map((name, i) => (i === index ? value : name)) });

    const handleAdd = () => {
        if (canAdd) onUpdate({ names: [...names, ''] });
    };

    const handleRemove = (index: number) => {
        if (canRemove) onUpdate({ names: names.filter((_, i) => i !== index) });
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
                    placeholder="Inserisci la domanda o il titolo della lista"
                />
            </div>

            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-earth">
                        Nomi <span className="font-mono text-earth-muted">{names.length}/{NAME_LIST_MAX_SIZE}</span>
                    </span>
                    <Button onClick={handleAdd} disabled={!canAdd} variant="secondary" size="sm" className="gap-2">
                        <Plus className="size-4" />
                        Aggiungi nome
                    </Button>
                </div>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {names.map((name, index) => (
                        <li key={index} className="flex items-center gap-2">
                            <label htmlFor={`${question.id}-name-${index}`} className="size-8 flex-none rounded-full bg-sand flex items-center justify-center text-sm font-bold text-earth-muted">
                                {index + 1}
                            </label>
                            <Input
                                id={`${question.id}-name-${index}`}
                                value={name}
                                onChange={(e) => handleNameChange(index, e.target.value)}
                                className={inputClassName}
                                placeholder={`Nome ${index + 1}`}
                                aria-label={`Nome ${index + 1}`}
                            />
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleRemove(index)}
                                disabled={!canRemove}
                                aria-label={`Rimuovi nome ${index + 1}`}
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
