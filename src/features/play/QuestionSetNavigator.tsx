import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { RevealState, RevealUpdater } from '../../types/game';
import { Button } from '../../components/ui/button';
import { getCurrentItemIndex } from '../questions/questionSetItems';

interface QuestionSetNavigatorProps {
    itemCount: number;
    reveal: RevealState;
    onRevealChange: RevealUpdater;
}

/** Moves between the sub-questions of a question set, hiding the answer on every move. */
export function QuestionSetNavigator({ itemCount, reveal, onRevealChange }: QuestionSetNavigatorProps) {
    const current = getCurrentItemIndex(reveal, itemCount);

    const goTo = (index: number) => onRevealChange(() => ({ step: index, answerRevealed: false }));

    return (
        <div className="flex items-center gap-1">
            <Button
                variant="outline"
                size="icon"
                onClick={() => goTo(current - 1)}
                disabled={current <= 0}
                aria-label="Domanda precedente"
                title="Domanda precedente"
                className="border-wood bg-sand text-earth hover:bg-paper-dim hover:text-earth"
            >
                <ChevronLeft className="size-4" />
            </Button>
            <span className="min-w-16 text-center font-mono text-sm text-earth" aria-live="polite">
                {itemCount > 0 ? current + 1 : 0}/{itemCount}
            </span>
            <Button
                variant="outline"
                size="icon"
                onClick={() => goTo(current + 1)}
                disabled={current >= itemCount - 1}
                aria-label="Domanda successiva"
                title="Domanda successiva"
                className="border-wood bg-sand text-earth hover:bg-paper-dim hover:text-earth"
            >
                <ChevronRight className="size-4" />
            </Button>
        </div>
    );
}
