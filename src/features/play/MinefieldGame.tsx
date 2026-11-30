import { useState } from 'react';
import type { MinefieldQuestion } from '../../types/quiz';
import { Card } from '../../components/ui/card';
import { motion } from 'framer-motion';

export function MinefieldGame({ question, isRevealed }: { question: MinefieldQuestion; isRevealed: boolean }) {
    const [revealedIndices, setRevealedIndices] = useState<number[]>([]);

    const handleCellClick = (index: number) => {
        if (revealedIndices.includes(index)) {
            setRevealedIndices(prev => prev.filter(i => i !== index));
        } else {
            setRevealedIndices(prev => [...prev, index]);
        }
    };

    // Ensure we have 20 cells even if data is partial
    const cells = Array.from({ length: 20 }, (_, i) =>
        question.grid?.[i] || {
            id: `empty - ${i} `,
            index: i,
            hiddenType: 'TEXT',
            hiddenContent: '',
            coverImage: undefined
        }
    );

    return (
        <div className="w-full space-y-8 flex flex-col items-center">
            {/* Question Title - Outside the grid as per requirements */}
            <Card className="bg-paper-dim border-outline  p-8 text-center  w-full max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold text-earth leading-tight">
                    {question.text}
                </h2>
            </Card>

            {/* Grid 5x4 */}
            {/* To maintain aspect ratio and fit screen, we might need some responsive sizing */}
            <div className="grid grid-cols-4 gap-4 w-full max-w-5xl aspect-[5/4] p-4">
                {cells.map((cell, i) => (
                    <div
                        key={cell.id || i}
                        role="button"
                        tabIndex={0}
                        aria-label={`Casella ${i + 1}, ${isRevealed || revealedIndices.includes(i) ? 'rivelata' : 'coperta'}`}
                        aria-pressed={isRevealed || revealedIndices.includes(i)}
                        className="group relative h-full w-full cursor-pointer focus-visible:outline focus-visible:outline-4 focus-visible:outline-grass"
                        onClick={() => handleCellClick(i)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault();
                                handleCellClick(i);
                            }
                        }}
                    >
                        <div className="relative h-full w-full overflow-hidden border-2 border-outline bg-paper-dim transition-colors group-hover:border-grass">

                            {/* Bottom Layer (Hidden Content) */}
                            <div className="absolute inset-0 flex items-center justify-center p-4 bg-grass-dark/30">
                                {cell.hiddenType === 'IMAGE' && cell.hiddenContent ? (
                                    <img src={cell.hiddenContent} className="w-full h-full object-contain pointer-events-none" alt="" />
                                ) : (
                                    <p className="text-earth font-bold text-xl md:text-3xl text-center select-none break-words max-w-full">
                                        {cell.hiddenContent}
                                    </p>
                                )}
                            </div>

                            {/* Top Layer (Visible Cover) */}
                            <motion.div
                                className="absolute inset-0 bg-sand flex items-center justify-center overflow-hidden"
                                initial={false}
                                animate={{ opacity: isRevealed || revealedIndices.includes(i) ? 0 : 1 }}
                                transition={{ duration: 0.5 }}
                            >
                                {cell.coverImage ? (
                                    <img src={cell.coverImage} className="w-full h-full object-cover pointer-events-none" alt="" />
                                ) : (
                                    <div className="flex items-center justify-center w-full h-full bg-sand text-earth font-mono text-2xl font-bold border border-outline">
                                        {i + 1}
                                    </div>
                                )}
                            </motion.div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
