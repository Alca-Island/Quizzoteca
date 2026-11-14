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
            <Card className="bg-slate-900/60 border-white/10 backdrop-blur-xl p-8 text-center shadow-2xl w-full max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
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
                            className="flex items-center gap-4 bg-slate-900/60 border border-white/10 rounded-xl px-6 py-4 shadow-xl"
                        >
                            <span className="size-10 flex-none rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold flex items-center justify-center">
                                {index + 1}
                            </span>
                            <p className="text-2xl text-white font-semibold break-words min-w-0">{clue.text}</p>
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
                        className="bg-green-500/10 border-2 border-green-500/40 rounded-2xl px-10 py-6 shadow-xl text-center max-w-4xl"
                    >
                        <p className="text-sm uppercase tracking-wider text-green-300/70 mb-1">Soluzione</p>
                        <p className="text-4xl font-bold text-green-400 break-words">{question.answer}</p>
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
                className="gap-2 border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 hover:text-amber-200 font-semibold"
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
                    ? 'bg-green-500/20 border-green-500 text-green-300 hover:bg-green-500/30 hover:text-green-200'
                    : 'border-slate-700 bg-slate-800/50 text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
            >
                {reveal.answerRevealed ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                SOLUZIONE
            </Button>
        </>
    );
}
