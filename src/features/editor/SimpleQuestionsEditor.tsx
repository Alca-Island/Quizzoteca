import type { SimpleQuestionsQuestion } from '../../types/quiz';
import { Input } from '../../components/ui/input';
import { createSimpleQuestionItem } from '../questions/questionSetItems';
import { QuestionSetEditor } from './QuestionSetEditor';
import { editorInputClassName } from './editorStyles';

interface SimpleQuestionsEditorProps {
    question: SimpleQuestionsQuestion;
    onUpdate: (updates: Partial<SimpleQuestionsQuestion>) => void;
}

export function SimpleQuestionsEditor({ question, onUpdate }: SimpleQuestionsEditorProps) {
    return (
        <QuestionSetEditor
            questionId={question.id}
            title={question.text}
            onTitleChange={(text) => onUpdate({ text })}
            items={question.items ?? []}
            onItemsChange={(items) => onUpdate({ items })}
            createItem={createSimpleQuestionItem}
            renderItem={(item, index, update) => (
                <>
                    <Input
                        value={item.question}
                        onChange={(e) => update({ question: e.target.value })}
                        className={editorInputClassName}
                        placeholder={`Domanda ${index + 1}`}
                        aria-label={`Testo domanda ${index + 1}`}
                    />
                    <Input
                        value={item.answer}
                        onChange={(e) => update({ answer: e.target.value })}
                        className={editorInputClassName}
                        placeholder="Risposta"
                        aria-label={`Risposta domanda ${index + 1}`}
                    />
                </>
            )}
        />
    );
}
