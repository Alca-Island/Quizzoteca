import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Lightbulb } from 'lucide-react';
import type { CluesQuestion } from '../../types/quiz';
import type { QuestionControlsProps, QuestionGameProps } from '../../types/game';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';

const isTypingTarget = (target: EventTarget | null) =>
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

export function CluesGame({ question, reveal }: QuestionGameProps<CluesQuestion>) {
    const clues = question.clues ?? [];
    const visibleClues = clues.slice(0, Math.min(reveal.step, clues.length));

    return (
        <div className="w-full flex flex-col items-center gap-8">
            <Card className="bg-paper-dim border-outline  p-8 text-center  w-full max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold text-earth leading-tight">
                    {question.text}
                </h2>
            </Card>

            <ol className="w-full max-w-4xl space-y-3" aria-live="polite">
                <AnimatePresence initial={false}>
                    {visibleClues.map((clue, index) => (
                        <motion.li
                            key={clue.id}
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ type: 'spring', duration: 0.5 }}
                            className="flex items-center gap-4 bg-paper-dim border border-outline rounded-none px-6 py-4 "
                        >
                            <span className="size-10 flex-none rounded-full bg-ochre/20 border border-ochre/40 text-earth font-bold flex items-center justify-center">
                                {index + 1}
                            </span>
                            <p className="text-2xl text-earth font-semibold break-words min-w-0">{clue.text}</p>
                        </motion.li>
                    ))}
                </AnimatePresence>
            </ol>

            <AnimatePresence>
                {reveal.answerRevealed && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ type: 'spring' }}
                        className="bg-grass/10 border-2 border-grass/40 rounded-none px-10 py-6  text-center max-w-4xl"
                    >
                        <p className="text-sm uppercase tracking-wider text-grass-dark mb-1">Soluzione</p>
                        <p className="text-4xl font-bold text-grass-dark break-words">{question.answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export function CluesControls({ question, reveal, onRevealChange }: QuestionControlsProps<CluesQuestion>) {
    const clueCount = question.clues?.length ?? 0;
    const shown = Math.min(reveal.step, clueCount);
    const hasMoreClues = shown < clueCount;

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || isTypingTarget(e.target)) return;
            const key = e.key.toLowerCase();
            if (key === 'i') {
                onRevealChange((prev) => ({ ...prev, step: Math.min(prev.step + 1, clueCount) }));
            } else if (key === 's') {
                onRevealChange((prev) => ({ ...prev, answerRevealed: !prev.answerRevealed }));
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [clueCount, onRevealChange]);

    return (
        <>
            <Button
                variant="outline"
                size="lg"
                onClick={() => onRevealChange((prev) => ({ ...prev, step: Math.min(prev.step + 1, clueCount) }))}
                disabled={!hasMoreClues}
                aria-label={`Mostra prossimo indizio (tasto I). Indizi mostrati: ${shown} di ${clueCount}`}
                title="Prossimo indizio (I)"
                className="gap-2 border-ochre/40 bg-ochre/10 text-earth hover:bg-ochre/20 hover:text-earth font-semibold"
            >
                <Lightbulb className="size-4" />
                INDIZIO
                <span className="font-mono text-xs opacity-80">{shown}/{clueCount}</span>
            </Button>

            <Button
                variant="outline"
                size="lg"
                onClick={() => onRevealChange((prev) => ({ ...prev, answerRevealed: !prev.answerRevealed }))}
                aria-pressed={reveal.answerRevealed}
                aria-label={reveal.answerRevealed ? 'Nascondi soluzione (tasto S)' : 'Mostra soluzione (tasto S)'}
                title="Soluzione (S)"
                className={`gap-2 font-semibold ${reveal.answerRevealed
                    ? 'bg-grass/20 border-grass text-grass-dark hover:bg-grass/30 hover:text-grass-dark'
                    : 'border-wood bg-sand text-earth hover:bg-paper-dim hover:text-earth'
                    }`}
            >
                {reveal.answerRevealed ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                SOLUZIONE
            </Button>
        </>
    );
}
