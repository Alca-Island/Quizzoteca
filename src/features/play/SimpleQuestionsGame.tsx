import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import type { SimpleQuestionsQuestion } from '../../types/quiz';
import type { QuestionControlsProps, QuestionGameProps } from '../../types/game';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { getCurrentItemIndex } from '../questions/questionSetItems';
import { QuestionSetNavigator } from './QuestionSetNavigator';

export function SimpleQuestionsGame({ question, reveal }: QuestionGameProps<SimpleQuestionsQuestion>) {
    const items = question.items ?? [];
    const item = items[getCurrentItemIndex(reveal, items.length)];

    return (
        <div className="w-full flex flex-col items-center gap-8">
            <p className="text-sm uppercase tracking-wider text-earth-muted">{question.text}</p>

            {item ? (
                <>
                    <Card key={item.id} className="bg-paper-dim border-outline p-8 text-center w-full max-w-4xl">
                        <h2 className="text-3xl md:text-4xl font-bold text-earth leading-tight break-words">{item.question}</h2>
                    </Card>

                    {reveal.answerRevealed && (
                        <motion.div
                            key={`${item.id}-answer`}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'spring' }}
                            className="bg-grass/10 border-2 border-grass/40 px-10 py-6 text-center max-w-4xl"
                        >
                            <p className="text-sm uppercase tracking-wider text-grass-dark mb-1">Risposta</p>
                            <p className="text-4xl font-bold text-grass-dark break-words">{item.answer}</p>
                        </motion.div>
                    )}
                </>
            ) : (
                <p className="text-earth-muted italic">Nessuna domanda.</p>
            )}
        </div>
    );
}

export function SimpleQuestionsControls({ question, reveal, onRevealChange }: QuestionControlsProps<SimpleQuestionsQuestion>) {
    return (
        <>
            <QuestionSetNavigator itemCount={question.items?.length ?? 0} reveal={reveal} onRevealChange={onRevealChange} />
            <Button
                variant="outline"
                size="lg"
                onClick={() => onRevealChange((prev) => ({ ...prev, answerRevealed: !prev.answerRevealed }))}
                aria-pressed={reveal.answerRevealed}
                aria-label={reveal.answerRevealed ? 'Nascondi risposta' : 'Mostra risposta'}
                className={`gap-2 font-semibold ${reveal.answerRevealed
                    ? 'bg-grass/20 border-grass text-grass-dark hover:bg-grass/30 hover:text-grass-dark'
                    : 'border-wood bg-sand text-earth hover:bg-paper-dim hover:text-earth'
                    }`}
            >
                {reveal.answerRevealed ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                RISPOSTA
            </Button>
        </>
    );
}
