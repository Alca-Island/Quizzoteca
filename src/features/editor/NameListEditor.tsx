import { Input } from '../../components/ui/input';
import { NAME_LIST_SIZE, type NameListQuestion } from '../../types/quiz';

interface NameListEditorProps {
    question: NameListQuestion;
    onUpdate: (updates: Partial<NameListQuestion>) => void;
}

const inputClassName = 'bg-paper border-sand text-earth focus-visible:ring-grass/50 focus-visible:ring-offset-0';

export function NameListEditor({ question, onUpdate }: NameListEditorProps) {
    const handleNameChange = (index: number, value: string) => {
        const names = Array.from({ length: NAME_LIST_SIZE }, (_, i) => question.names[i] ?? '');
        names[index] = value;
        onUpdate({ names });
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
                <span className="text-sm font-medium text-earth">Nomi</span>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {Array.from({ length: NAME_LIST_SIZE }, (_, index) => (
                        <li key={index} className="flex items-center gap-2">
                            <label htmlFor={`${question.id}-name-${index}`} className="size-8 flex-none rounded-full bg-sand flex items-center justify-center text-sm font-bold text-earth-muted">
                                {index + 1}
                            </label>
                            <Input
                                id={`${question.id}-name-${index}`}
                                value={question.names[index] ?? ''}
                                onChange={(e) => handleNameChange(index, e.target.value)}
                                className={inputClassName}
                                placeholder={`Nome ${index + 1}`}
                                aria-label={`Nome ${index + 1}`}
                            />
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}
