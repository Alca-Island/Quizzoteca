import { useEffect, useRef, useState } from 'react';
import { create } from 'zustand';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Music, Pause, Play, RotateCcw } from 'lucide-react';
import type { GuessSongQuestion } from '../../types/quiz';
import type { QuestionControlsProps, QuestionGameProps } from '../../types/game';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { formatSeconds, loadYouTubeApi, parseYouTubeId, YT_PLAYER_STATE, type YTPlayer } from '../../lib/youtube';

type PlayerStatus = 'loading' | 'ready' | 'playing' | 'paused' | 'error';

// The game view owns the YouTube player while the controls live in the session nav bar,
// so they share it through this small store. `ownerId` ties the player to its question,
// since the outgoing question's player stays alive during the exit animation.
interface SongPlayerState {
    ownerId: string | null;
    player: YTPlayer | null;
    status: PlayerStatus;
}

const useSongPlayer = create<SongPlayerState>(() => ({ ownerId: null, player: null, status: 'loading' }));

const updateFor = (ownerId: string, updates: Partial<Omit<SongPlayerState, 'ownerId'>>) =>
    useSongPlayer.setState((s) => (s.ownerId === ownerId ? updates : s));

function useSongPlayerFor(questionId: string) {
    const isOwner = useSongPlayer((s) => s.ownerId === questionId);
    const player = useSongPlayer((s) => s.player);
    const status = useSongPlayer((s) => s.status);
    return isOwner ? { player, status } : { player: null, status: 'loading' as PlayerStatus };
}

const isTypingTarget = (target: EventTarget | null) =>
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

export function GuessSongGame({ question, reveal }: QuestionGameProps<GuessSongQuestion>) {
    const containerRef = useRef<HTMLDivElement>(null);
    const questionId = question.id;
    const videoId = parseYouTubeId(question.youtubeUrl ?? '');
    const startSeconds = question.startSeconds ?? 0;
    const { status } = useSongPlayerFor(questionId);

    useEffect(() => {
        const container = containerRef.current;
        if (!container || !videoId) {
            useSongPlayer.setState({ ownerId: questionId, player: null, status: 'error' });
            return;
        }

        let player: YTPlayer | null = null;
        let cancelled = false;
        useSongPlayer.setState({ ownerId: questionId, player: null, status: 'loading' });

        // YT replaces the target node with an iframe, so give it a node React doesn't manage.
        const target = document.createElement('div');
        container.appendChild(target);

        loadYouTubeApi()
            .then((YT) => {
                if (cancelled) return;
                player = new YT.Player(target, {
                    videoId,
                    width: '100%',
                    height: '100%',
                    playerVars: { start: startSeconds, controls: 0, disablekb: 1, rel: 0, playsinline: 1, iv_load_policy: 3 },
                    events: {
                        onReady: (e) => !cancelled && updateFor(questionId, { player: e.target, status: 'ready' }),
                        onStateChange: (e) => {
                            if (cancelled) return;
                            if (e.data === YT_PLAYER_STATE.PLAYING) updateFor(questionId, { status: 'playing' });
                            else if (e.data === YT_PLAYER_STATE.PAUSED || e.data === YT_PLAYER_STATE.ENDED) updateFor(questionId, { status: 'paused' });
                        },
                        onError: () => !cancelled && updateFor(questionId, { status: 'error' }),
                    },
                });
            })
            .catch(() => !cancelled && updateFor(questionId, { status: 'error' }));

        return () => {
            cancelled = true;
            player?.destroy();
            container.replaceChildren();
            useSongPlayer.setState((s) => (s.ownerId === questionId ? { ownerId: null, player: null, status: 'loading' } : s));
        };
    }, [questionId, videoId, startSeconds]);

    const isPlaying = status === 'playing';

    return (
        <div className="w-full flex flex-col items-center gap-8">
            <Card className="bg-slate-900/60 border-white/10 backdrop-blur-xl p-8 text-center shadow-2xl w-full max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                    {question.text}
                </h2>
            </Card>

            <div className="relative w-full max-w-3xl aspect-video rounded-2xl overflow-hidden border border-white/10 bg-slate-950 shadow-2xl">
                {/* Kept mounted (just invisible) so playback continues seamlessly when the video is revealed. */}
                <div
                    ref={containerRef}
                    className={`absolute inset-0 transition-opacity duration-500 ${reveal.answerRevealed ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                    aria-hidden={!reveal.answerRevealed}
                />

                {!reveal.answerRevealed && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-indigo-950 via-slate-950 to-fuchsia-950">
                        <motion.div
                            animate={isPlaying ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                            transition={isPlaying ? { repeat: Infinity, duration: 0.9 } : undefined}
                            className="size-32 rounded-full bg-fuchsia-500/20 border-2 border-fuchsia-400/50 flex items-center justify-center shadow-[0_0_40px_rgba(217,70,239,0.35)]"
                        >
                            <Music className="size-16 text-fuchsia-300" />
                        </motion.div>
                        <p className="text-lg font-semibold text-slate-300" aria-live="polite">
                            {status === 'error'
                                ? 'Video non disponibile'
                                : status === 'loading'
                                    ? 'Caricamento…'
                                    : isPlaying
                                        ? 'In riproduzione…'
                                        : status === 'paused'
                                            ? 'In pausa'
                                            : 'Pronto'}
                        </p>
                    </div>
                )}
            </div>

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

export function GuessSongControls({ question, reveal, onRevealChange }: QuestionControlsProps<GuessSongQuestion>) {
    const { player, status } = useSongPlayerFor(question.id);
    const startSeconds = question.startSeconds ?? 0;
    const [elapsed, setElapsed] = useState(0);
    const canControl = player !== null && status !== 'loading' && status !== 'error';
    const isPlaying = status === 'playing';

    useEffect(() => {
        if (!player || !isPlaying) return;
        const update = () => setElapsed(Math.max(0, player.getCurrentTime() - startSeconds));
        update();
        const interval = window.setInterval(update, 250);
        return () => window.clearInterval(interval);
    }, [player, isPlaying, startSeconds]);

    const togglePlay = () => {
        if (!canControl) return;
        if (isPlaying) player.pauseVideo();
        else player.playVideo();
    };

    const restart = () => {
        if (!canControl) return;
        player.seekTo(startSeconds, true);
        player.playVideo();
        setElapsed(0);
    };

    const toggleAnswer = () => onRevealChange((prev) => ({ ...prev, answerRevealed: !prev.answerRevealed }));

    // Handlers read the latest player/status through refs so the listener isn't re-bound on every tick.
    const actions = useRef({ togglePlay, restart, toggleAnswer });
    useEffect(() => {
        actions.current = { togglePlay, restart, toggleAnswer };
    });

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || isTypingTarget(e.target)) return;
            const key = e.key.toLowerCase();
            if (key === 'p') actions.current.togglePlay();
            else if (key === 'r') actions.current.restart();
            else if (key === 's') actions.current.toggleAnswer();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <>
            <Button
                variant="outline"
                size="lg"
                onClick={togglePlay}
                disabled={!canControl}
                aria-pressed={isPlaying}
                aria-label={isPlaying ? 'Metti in pausa (tasto P)' : 'Riproduci (tasto P)'}
                title={isPlaying ? 'Pausa (P)' : 'Play (P)'}
                className="gap-2 border-fuchsia-500/40 bg-fuchsia-500/10 text-fuchsia-300 hover:bg-fuchsia-500/20 hover:text-fuchsia-200 font-semibold"
            >
                {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
                {isPlaying ? 'PAUSA' : 'PLAY'}
                <span className="font-mono text-xs opacity-80" aria-label="Secondi riprodotti">{formatSeconds(elapsed)}</span>
            </Button>

            <Button
                variant="outline"
                size="icon"
                onClick={restart}
                disabled={!canControl}
                aria-label="Ricomincia dall'inizio (tasto R)"
                title="Ricomincia (R)"
                className="size-11 border-slate-700 bg-slate-800/50 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
                <RotateCcw className="size-4" />
            </Button>

            <Button
                variant="outline"
                size="lg"
                onClick={toggleAnswer}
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
