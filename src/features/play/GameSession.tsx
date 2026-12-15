import { useState } from 'react';
import { useQuizStore } from '../../store/quizStore';
import type { QuizSection } from '../../types/quiz';
import { INITIAL_REVEAL_STATE, type Player, type RevealState } from '../../types/game';
import { Button } from '../../components/ui/button';

import { ArrowLeft, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scoreboard } from './Scoreboard';
import { getQuestionDefinition } from '../questions/registry';

interface GameSessionProps {
  section: QuizSection;
  players: Player[];
  onExit: () => void;
}

export function GameSession({ section, players: initialPlayers, onExit }: GameSessionProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questionVisit, setQuestionVisit] = useState(0);
  const [reveal, setReveal] = useState<RevealState>(INITIAL_REVEAL_STATE);
  const { updatePlayerScore, activeSession } = useQuizStore();

  // Use players from store if available (preferable for consistency), or fallback to props/initial
  // Actually, since we are in a session, activeSession.players should be the source of truth.
  const players = activeSession?.players || initialPlayers;

  const currentQuestion = section.questions[currentQuestionIndex];
  const definition = currentQuestion ? getQuestionDefinition(currentQuestion) : undefined;
  const QuestionControls = definition?.Controls;
  const isLastQuestion = currentQuestionIndex === section.questions.length - 1;
  const isFirstQuestion = currentQuestionIndex === 0;

  const goToQuestion = (index: number) => {
    setReveal(INITIAL_REVEAL_STATE);
    setQuestionVisit((visit) => visit + 1);
    setCurrentQuestionIndex(index);
  };

  const handleNext = () => {
    if (!isLastQuestion) goToQuestion(currentQuestionIndex + 1);
  };

  const handlePrev = () => {
    if (!isFirstQuestion) goToQuestion(currentQuestionIndex - 1);
  };



  if (!currentQuestion) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] text-center space-y-8">
        <h2 className="text-4xl font-bold text-earth">Section Completed!</h2>

        <div className="w-full max-w-4xl">
          <h3 className="text-2xl text-grass-dark mb-6">Current Scores</h3>
          <Scoreboard players={players} onUpdateScore={updatePlayerScore} />
        </div>

        <Button onClick={onExit} variant="premium" size="lg" className="mt-8">Back to Hub</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)]">
      {/* Top Bar Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onExit} className="text-earth-muted hover:text-earth">
            <ArrowLeft className="mr-2 size-4" />
            Exit Section
            </Button>
            
            {/* Quick Navigation Dropdown */}
            <select 
                value={currentQuestionIndex}
                onChange={(e) => goToQuestion(Number(e.target.value))}
                className="bg-paper-dim border border-outline rounded-none text-earth text-sm p-2 focus:ring-2 focus:ring-grass outline-none"
            >
                {section.questions.map((q, idx) => {
                    const label = getQuestionDefinition(q)?.getNavLabel?.(q) ?? (q.text ?? '').substring(0, 30);
                    return (
                        <option key={q.id} value={idx}>
                             {idx + 1}. {label}
                        </option>
                    );
                })}
            </select>
        </div>

        <div className="text-earth-muted font-mono">
          Question {currentQuestionIndex + 1} / {section.questions.length}
        </div>
      </div>

      {/* Main Game Area */}
      <div className="flex-1 w-full flex gap-4 min-h-0 relative">

        {/* Left Sidebar: Scoreboard */}
        <div className="w-72 flex-none hidden lg:block relative z-10 pl-6 pt-12">
          <div className="sticky top-12 bg-paper-dim rounded-none p-4 border border-outline ">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-earth-muted uppercase tracking-wider">Classifica</h3>
              <div className="text-xs text-earth-muted font-mono">{players.length} Players</div>
            </div>
            <Scoreboard players={players} onUpdateScore={updatePlayerScore} compact={true} />
          </div>
        </div>

        {/* Question Area - Centered in remaining space */}
        <div className="flex-1 flex flex-col items-center gap-8 min-w-0 pb-12 px-4 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentQuestion.id}-${questionVisit}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              {definition ? (
                definition.renderGame({ question: currentQuestion, reveal })
              ) : (
                <p className="text-center text-earth-muted italic">Tipo di domanda non supportato.</p>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex flex-wrap items-center justify-center gap-2 border border-outline bg-paper-dim p-3">
            <Button
              variant="outline"
              size="lg"
              onClick={handlePrev}
              disabled={isFirstQuestion}
              className="w-32 border-wood bg-sand text-earth transition-all font-semibold hover:bg-paper-dim hover:text-earth"
            >
              <ArrowLeft className="mr-2 size-4" />
              Prev
            </Button>

            {QuestionControls ? (
              <QuestionControls key={currentQuestion.id} question={currentQuestion} reveal={reveal} onRevealChange={setReveal} />
            ) : (
              <Button
                variant="outline"
                size="icon"
                onClick={() => setReveal((prev) => ({ ...prev, answerRevealed: !prev.answerRevealed }))}
                aria-pressed={reveal.answerRevealed}
                aria-label={reveal.answerRevealed ? 'Nascondi risposta' : 'Mostra risposta'}
                className={`rounded-full size-12 border-2 transition-all duration-300 ${reveal.answerRevealed
                  ? 'bg-grass/20 border-grass text-grass-dark'
                  : 'bg-sand border-wood text-earth hover:bg-paper-dim'
                  }`}
              >
                {reveal.answerRevealed ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </Button>
            )}

            <Button
              variant="premium"
              size="lg"
              onClick={handleNext}
              disabled={isLastQuestion}
              className="w-32"
            >
              Next
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>

          {/* Mobile Scoreboard (visible only on small screens) */}
          <div className="w-full lg:hidden">
            <Scoreboard players={players} onUpdateScore={updatePlayerScore} />
          </div>
        </div>
      </div>


    </div>
  );
}
