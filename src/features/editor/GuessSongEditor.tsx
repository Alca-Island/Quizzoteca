import { useState } from 'react';
import type { GuessSongQuestion } from '../../types/quiz';
import { Input } from '../../components/ui/input';
import { formatSeconds, parseYouTubeId } from '../../lib/youtube';

interface GuessSongEditorProps {
    question: GuessSongQuestion;
    onUpdate: (updates: Partial<GuessSongQuestion>) => void;
}

const inputClassName = 'bg-paper border-sand text-earth focus-visible:ring-grass/50 focus-visible:ring-offset-0';

/** Accepts "45", "1:30" or "1:02:03". Returns undefined for empty input, null when invalid. */
function parseStartTime(value: string): number | undefined | null {
    const trimmed = value.trim();
    if (!trimmed) return undefined;
    if (!/^\d+(:\d{1,2}){0,2}$/.test(trimmed)) return null;
    return trimmed.split(':').reduce((acc, part) => acc * 60 + Number(part), 0);
}

export function GuessSongEditor({ question, onUpdate }: GuessSongEditorProps) {
    const videoId = parseYouTubeId(question.youtubeUrl ?? '');
    const hasUrl = Boolean(question.youtubeUrl?.trim());
    const [startText, setStartText] = useState(question.startSeconds ? formatSeconds(question.startSeconds) : '');
    const startInvalid = parseStartTime(startText) === null;

    const handleStartChange = (value: string) => {
        setStartText(value);
        const parsed = parseStartTime(value);
        if (parsed !== null) onUpdate({ startSeconds: parsed });
    };

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <label htmlFor={`${question.id}-text`} className="text-sm font-medium text-earth">Domanda</label>
                <Input
                    id={`${question.id}-text`}
                    value={question.text}
                    onChange={(e) => onUpdate({ text: e.target.value })}
                    className={inputClassName}
                    placeholder="es. Che canzone è?"
                />
            </div>

            <div className="grid gap-4 md:grid-cols-[1fr_10rem]">
                <div className="space-y-2">
                    <label htmlFor={`${question.id}-url`} className="text-sm font-medium text-earth">Link YouTube</label>
                    <Input
                        id={`${question.id}-url`}
                        value={question.youtubeUrl ?? ''}
                        onChange={(e) => onUpdate({ youtubeUrl: e.target.value })}
                        className={inputClassName}
                        placeholder="https://www.youtube.com/watch?v=..."
                        aria-invalid={hasUrl && !videoId}
                    />
                    {hasUrl && !videoId && (
                        <p className="text-xs text-brick">Link YouTube non valido.</p>
                    )}
                </div>
                <div className="space-y-2">
                    <label htmlFor={`${question.id}-start`} className="text-sm font-medium text-earth">Inizia da</label>
                    <Input
                        id={`${question.id}-start`}
                        value={startText}
                        onChange={(e) => handleStartChange(e.target.value)}
                        className={inputClassName}
                        placeholder="0:00"
                        aria-invalid={startInvalid}
                    />
                    {startInvalid && <p className="text-xs text-brick">Usa 45 oppure 1:30.</p>}
                </div>
            </div>

            {videoId && (
                <div className="aspect-video w-full max-w-md overflow-hidden rounded-none border border-sand bg-black">
                    <iframe
                        src={`https://www.youtube-nocookie.com/embed/${videoId}?start=${question.startSeconds ?? 0}&rel=0`}
                        title="Anteprima canzone"
                        className="size-full"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                    />
                </div>
            )}

            <div className="space-y-2">
                <label htmlFor={`${question.id}-answer`} className="text-sm font-medium text-earth">Soluzione</label>
                <Input
                    id={`${question.id}-answer`}
                    value={question.answer ?? ''}
                    onChange={(e) => onUpdate({ answer: e.target.value })}
                    className={inputClassName}
                    placeholder="es. Queen – Bohemian Rhapsody"
                />
            </div>
        </div>
    );
}
