import { useCallback, useEffect, useState } from 'react';

const TICK_MS = 200;

/** Countdown driven by an absolute end time, so it doesn't drift when ticks are throttled. */
export function useCountdown() {
    const [endsAt, setEndsAt] = useState<number | null>(null);
    const [remaining, setRemaining] = useState(0);

    useEffect(() => {
        if (endsAt === null) return;
        const update = () => {
            const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
            setRemaining(left);
            if (left === 0) setEndsAt(null);
        };
        const interval = window.setInterval(update, TICK_MS);
        return () => window.clearInterval(interval);
    }, [endsAt]);

    const start = useCallback((seconds: number) => {
        setRemaining(seconds);
        setEndsAt(seconds > 0 ? Date.now() + seconds * 1000 : null);
    }, []);

    return { remaining, isRunning: endsAt !== null, start };
}
