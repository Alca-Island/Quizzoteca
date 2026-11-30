import React from 'react';
import { Button } from './ui/button';
import { Edit3, Play } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentMode: 'editor' | 'play';
  onModeChange: (mode: 'editor' | 'play') => void;
}

export function Layout({ children, currentMode, onModeChange }: LayoutProps) {
  return (
    <div className="pixel-world min-h-screen text-earth font-sans selection:bg-grass/20">
      <nav className="sticky top-0 z-50 w-full border-b-4 border-outline bg-paper shadow-[0_3px_0_#e6d39e]">
        <div className="container flex min-h-16 flex-wrap items-center justify-between gap-3 px-4 py-2">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center border-2 border-outline bg-grass font-bold text-xl text-paper shadow-[2px_2px_0_#4a321f]">
              Q
            </div>
            <span className="font-bold text-xl tracking-tight text-earth">
              Quizzoteca
            </span>
          </div>

          <div className="flex items-center gap-2 border-2 border-outline bg-paper-dim p-1">
            <Button
              variant={currentMode === 'editor' ? 'premium' : 'ghost'}
              size="sm"
              onClick={() => onModeChange('editor')}
              className="gap-2 transition-all duration-300"
            >
              <Edit3 className="size-4" />
              Editor
            </Button>
            <Button
              variant={currentMode === 'play' ? 'premium' : 'ghost'}
              size="sm"
              onClick={() => onModeChange('play')}
              className="gap-2 transition-all duration-300"
            >
              <Play className="size-4" />
              Play
            </Button>
          </div>
        </div>
      </nav>

      <main className="container relative px-4 py-8">
        {children}
      </main>
    </div>
  );
}
