import { useState, useEffect } from 'react';
import type { MapQuestion } from '../../types/quiz';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../../components/ui/button';
import { X, Eye } from 'lucide-react';

interface MapGameProps {
    question: MapQuestion;
    isRevealed: boolean; // From global context, though we might handle local reveal too
}

export function MapGame({ question }: MapGameProps) {
    const [activePinId, setActivePinId] = useState<string | null>(null);
    // We use local reveal state because each pin is a separate interaction
    const [localIsRevealed, setLocalIsRevealed] = useState(false);

    const activePin = question.pins.find(p => p.id === activePinId);

    useEffect(() => {
        // Reset local reveal when closing or switching pins
        setLocalIsRevealed(false);
    }, [activePinId]);

    const handlePinClick = (pinId: string) => {
        if (activePinId === pinId) {
            // Toggle or do nothing? Let's just keep it open.
            return;
        }
        setActivePinId(pinId);
    };

    const handleClose = () => {
        setActivePinId(null);
    };

    // Default size is 40 if not set
    const currentPinSize = question.pinSize || 40;

    return (
        <div className="flex items-center justify-center w-full h-[80vh] bg-paper rounded-none border border-sand overflow-hidden select-none relative">
            {/* Map Layer Container - shrink wraps the image */}
            <div 
                className="relative block w-fit h-fit max-w-full max-h-full"
                style={{ lineHeight: 0 }}
            >
                {question.mapImageUrl && (
                   <img 
                       src={question.mapImageUrl} 
                       alt="Game Map" 
                       className="block max-w-full w-auto h-auto object-contain pointer-events-none"
                       style={{ maxHeight: '80vh' }}
                   />
                )}

                {question.pins.map((pin, index) => (
                    <motion.button
                        key={pin.id}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: index * 0.1, type: 'spring' }}
                        style={{ 
                            left: `${pin.x}%`, 
                            top: `${pin.y}%`,
                            width: `${currentPinSize}px`,
                            height: `${currentPinSize}px`,
                            fontSize: `${currentPinSize * 0.4}px`
                        }}
                        className={`absolute transform -translate-x-1/2 -translate-y-1/2 z-10 
                            rounded-full flex items-center justify-center border-2
                            transition-all duration-300 hover:scale-125 focus-visible:outline focus-visible:outline-4 focus-visible:outline-grass
                            ${activePinId === pin.id 
                                ? 'bg-white border-brick-dark text-brick-dark scale-125 ring-4 ring-brick/30'
                                : 'bg-brick-dark border-paper text-paper hover:bg-brick'
                            }`}
                        onClick={(e) => {
                             e.stopPropagation();
                             handlePinClick(pin.id);
                        }}
                    >
                        <span className="font-bold font-mono">{index + 1}</span>
                    </motion.button>
                ))}
            </div>

            {/* Overlay Layer */}
            <AnimatePresence>
                {activePin && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-20 flex items-center justify-center bg-earth/70 p-4 sm:p-8"
                        onClick={handleClose}
                    >
                        <motion.div
                            layout
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="flex max-h-full w-full max-w-2xl flex-col overflow-hidden border-2 border-outline bg-paper shadow-[4px_4px_0_#4a321f]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Header */}
                            <div className="flex flex-none items-center justify-between border-b-2 border-outline bg-paper-dim p-4">
                                <h3 className="text-lg font-bold text-earth">
                                    Domanda {question.pins.findIndex(p => p.id === activePin.id) + 1}
                                </h3>
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    onClick={handleClose}
                                    className="rounded-none hover:bg-brick/10 hover:text-brick"
                                >
                                    <X className="size-5" />
                                </Button>
                            </div>

                            {/* Content - SCROLLABLE */}
                            <div className="p-8 text-center space-y-8 flex-1 overflow-y-auto">
                                <div className="space-y-4">
                                    <h2 className="text-3xl font-bold text-earth leading-relaxed break-words">
                                        {activePin.question}
                                    </h2>
                                </div>

                                <div className="min-h-[4rem] flex items-center justify-center">
                                    <AnimatePresence mode="wait">
                                        {localIsRevealed ? (
                                            <motion.div
                                                key="answer"
                                                layout
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                className="bg-grass/10 border border-grass/20 rounded-none p-6 w-full"
                                            >
                                                <p className="text-2xl font-bold text-grass-dark break-words">
                                                    {activePin.answer}
                                                </p>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="button"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                            >
                                                <Button 
                                                    size="lg" 
                                                    className="gap-2 bg-grass-dark px-8 text-paper hover:bg-grass"
                                                    onClick={() => setLocalIsRevealed(true)}
                                                >
                                                    <Eye className="size-5" />
                                                    Mostra Risposta
                                                </Button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
