import type { GuessFusionQuestion } from '../../types/quiz';
import { Card } from '../../components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

interface GuessFusionGameProps {
    question: GuessFusionQuestion;
    isRevealed: boolean;
}

export function GuessFusionGame({ question, isRevealed }: GuessFusionGameProps) {
    return (
        <div className="w-full flex flex-col items-center gap-8">
            <Card className="bg-paper-dim border-outline  p-8 text-center  w-full max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold text-earth leading-tight">
                    {question.text}
                </h2>
            </Card>

            <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full max-w-7xl px-4">
                {/* Main Image Container */}
                <motion.div
                    layout
                    className="relative w-full max-w-2xl aspect-square bg-paper rounded-none border-2 border-sand overflow-hidden  flex-shrink-0"
                >
                    <img
                        src={question.imageUrl}
                        alt="Fusion"
                        className="w-full h-full object-contain"
                    />
                </motion.div>

                {/* Answers Reveal Area */}
                <AnimatePresence>
                    {isRevealed && (
                        <motion.div
                            initial={{ opacity: 0, x: 20, width: 0 }}
                            animate={{ opacity: 1, x: 0, width: 'auto' }}
                            exit={{ opacity: 0, x: 20, width: 0 }}
                            className="flex h-full w-full min-w-0 flex-col items-center justify-center gap-6 overflow-hidden md:items-start"
                        >
                            <motion.div
                                initial={{ opacity: 0, x: -50, scale: 0.8 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                transition={{ delay: 0.1, type: "spring" }}
                                className="w-full break-words border-2 border-outline bg-grass px-4 py-6 text-center text-2xl font-bold text-paper sm:px-10 sm:text-3xl"
                            >
                                {question.answer1}
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                                className="text-earth-muted font-bold text-4xl py-2 w-full text-center"
                            >
                                +
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: -50, scale: 0.8 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                transition={{ delay: 0.5, type: "spring" }}
                                className="w-full break-words border-2 border-outline bg-water-dark px-4 py-6 text-center text-2xl font-bold text-paper sm:px-10 sm:text-3xl"
                            >
                                {question.answer2}
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
