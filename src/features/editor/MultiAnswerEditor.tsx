import type { MultiAnswerQuestion } from '../../types/quiz';
import { Input } from '../../components/ui/input';
import { createMultiAnswerItem } from '../questions/questionSetItems';
import { QuestionSetEditor } from './QuestionSetEditor';
import { editorInputClassName } from './editorStyles';

interface MultiAnswerEditorProps {
    question: MultiAnswerQuestion;
    onUpdate: (updates: Partial<MultiAnswerQuestion>) => void;
}

export function MultiAnswerEditor({ question, onUpdate }: MultiAnswerEditorProps) {
    return (
        <QuestionSetEditor
            questionId={question.id}
            title={question.text}
            onTitleChange={(text) => onUpdate({ text })}
            items={question.items ?? []}
            onItemsChange={(items) => onUpdate({ items })}
            createItem={createMultiAnswerItem}
            renderItem={(item, index, update) => (
                <>
                    <Input
                        value={item.question}
                        onChange={(e) => update({ question: e.target.value })}
                        className={editorInputClassName}
                        placeholder={`Domanda ${index + 1}`}
                        aria-label={`Testo domanda ${index + 1}`}
                    />
                    <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <legend className="sr-only">Risposte della domanda {index + 1}</legend>
                        {item.options.map((option, optionIndex) => (
                            <div key={optionIndex} className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    name={`${item.id}-correct`}
                                    checked={item.correctIndex === optionIndex}
                                    onChange={() => update({ correctIndex: optionIndex })}
                                    aria-label={`Segna risposta ${optionIndex + 1} come corretta`}
                                    title="Risposta corretta"
                                    className="size-4 flex-none accent-grass"
                                />
                                <Input
                                    value={option}
                                    onChange={(e) =>
                                        update({ options: item.options.map((o, i) => (i === optionIndex ? e.target.value : o)) })
                                    }
                                    className={`${editorInputClassName} ${item.correctIndex === optionIndex ? 'border-grass' : ''}`}
                                    placeholder={`Risposta ${optionIndex + 1}`}
                                    aria-label={`Risposta ${optionIndex + 1} della domanda ${index + 1}`}
                                />
                            </div>
                        ))}
                    </fieldset>
                </>
            )}
        />
    );
}
