import { useQuizStore } from '../../store/quizStore';
import { Card, CardHeader, CardTitle, CardDescription } from '../../components/ui/card'; // Check path
import { Button } from '../../components/ui/button';
import { Play, Users, Trophy, LogOut } from 'lucide-react';
import { Scoreboard } from './Scoreboard';

interface GameHubProps {
    quizId: string;
    onSelectSection: (sectionId: string) => void;
    onExit: () => void;
}

export function GameHub({ quizId, onSelectSection, onExit }: GameHubProps) {
    const { quizzes, activeSession, updatePlayerScore, endSession } = useQuizStore();

    // Safety check, though parent should handle logic
    const quiz = quizzes.find(q => q.id === quizId);
    if (!quiz || !activeSession) return null;

    return (
        <div className="max-w-7xl mx-auto space-y-8 p-6 h-[calc(100vh-4rem)] flex flex-col">
            {/* Header / Title Bar */}
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight text-earth sm:text-4xl">
                        <Trophy className="size-8 text-ochre" />
                        {quiz.title} <span className="text-earth-muted font-thin">|</span> Hub
                    </h1>
                    <p className="text-earth-muted mt-1">Scegli un Tabellone per giocare</p>
                </div>
                <Button variant="ghost" onClick={() => { endSession(); onExit(); }} className="text-earth-muted hover:text-brick">
                    <LogOut className="mr-2 size-4" />
                    Termina Sessione
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-1 min-h-0">
                {/* Main Content: Tabelloni Grid */}
                <div className="lg:col-span-3 overflow-y-auto pr-2">
                    <div className="grid md:grid-cols-2 gap-6">
                        {quiz.sections.map(section => (
                            <Card
                                key={section.id}
                                role="button"
                                tabIndex={0}
                                aria-label={`Gioca il tabellone ${section.title}`}
                                onKeyDown={(event) => {
                                    if (event.key !== 'Enter' && event.key !== ' ') return;
                                    event.preventDefault();
                                    onSelectSection(section.id);
                                }}
                                className="group cursor-pointer border-outline bg-paper transition-colors hover:border-grass hover:bg-paper-dim focus-visible:outline focus-visible:outline-4 focus-visible:outline-grass"
                                onClick={() => onSelectSection(section.id)}
                            >
                                <CardHeader>
                                    <CardTitle className="text-2xl text-earth group-hover:text-grass-dark transition-colors flex items-center justify-between">
                                        {section.title}
                                        <Play className="size-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </CardTitle>
                                    <CardDescription className="text-earth-muted">
                                        {section.questions.length} Domande
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        ))}
                        {quiz.sections.length === 0 && (
                            <div className="col-span-full text-center text-earth-muted py-12 border border-dashed border-sand rounded-none">
                                Nessun tabellone disponibile.
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Sidebar: Persistent Scoreboard */}
                <div className="bg-paper rounded-none border border-outline p-4 flex flex-col">
                    <h3 className="text-lg font-semibold text-earth mb-4 flex items-center gap-2">
                        <Users className="size-4" />
                        Classifica
                    </h3>
                    <div className="flex-1 overflow-y-auto">
                        <Scoreboard
                            players={activeSession.players}
                            onUpdateScore={updatePlayerScore}
                            compact={true}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
