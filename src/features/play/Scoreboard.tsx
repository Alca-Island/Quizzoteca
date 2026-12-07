import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Plus, Minus, Trophy } from 'lucide-react';
import type { Player } from '../../types/game';
import { motion } from 'framer-motion';
import { getPlayerIcon } from './playerIcons';

interface ScoreboardProps {
  players: Player[];
  onUpdateScore: (playerId: string, delta: number) => void;
  compact?: boolean;
}

export function Scoreboard({ players, onUpdateScore, compact = false }: ScoreboardProps) {
  const [frozenOrder, setFrozenOrder] = useState<Map<string, number> | null>(null);
  const sortedPlayers = [...players].sort((a, b) =>
    frozenOrder
      ? (frozenOrder.get(a.id) ?? players.length) - (frozenOrder.get(b.id) ?? players.length)
      : b.score - a.score
  );
  const freezeRanking = () => {
    setFrozenOrder(new Map(sortedPlayers.map((player, index) => [player.id, index])));
  };
  const resumeRanking = () => setFrozenOrder(null);

  if (compact) {
    return (
      <div className="space-y-2">
        {sortedPlayers.map((player, index) => (
          <div
            key={player.id}
            className="flex items-center justify-between bg-paper-dim p-2 rounded-none border border-outline"
          >
            <div className="flex items-center gap-2 overflow-hidden">
              <div className={`flex-none size-6 rounded-full flex items-center justify-center text-xs font-bold ${index === 0 ? 'bg-ochre/20 text-earth' : 'bg-sand text-earth'
                }`}>
                {index + 1}
              </div>
              <img src={getPlayerIcon(player.iconId).src} alt="" className="size-8 shrink-0 object-contain" />
              <span className="truncate font-medium text-earth text-sm">{player.name}</span>
            </div>
            <div
              className="flex items-center gap-3"
              onMouseEnter={freezeRanking}
              onMouseLeave={resumeRanking}
            >
              <span className="font-mono font-bold text-grass-dark">{player.score}</span>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="size-6 h-6 w-6" onClick={() => onUpdateScore(player.id, -10)}>
                  <Minus className="size-3" />
                </Button>
                <Button variant="ghost" size="icon" className="size-6 h-6 w-6" onClick={() => onUpdateScore(player.id, 10)}>
                  <Plus className="size-3" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {sortedPlayers.map((player, index) => (
          <motion.div
            key={player.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card className={`relative overflow-hidden border-outline bg-paper transition-colors ${index === 0 ? 'border-ochre' : ''}`}>
              {index === 0 && (
                <div className="absolute top-0 right-0 p-2">
                  <Trophy className="size-4 text-ochre" />
                </div>
              )}

              <div
                className="p-4 flex flex-col items-center gap-3"
                onMouseEnter={freezeRanking}
                onMouseLeave={resumeRanking}
              >
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2">
                    <img src={getPlayerIcon(player.iconId).src} alt="" className="size-8 shrink-0 object-contain" />
                    <h3 className="font-bold text-earth truncate max-w-[150px]">{player.name}</h3>
                  </div>
                  <div className="text-3xl font-black text-grass-dark font-mono my-1">
                    {player.score}
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-paper rounded-none p-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 hover:bg-brick/10 hover:text-brick"
                    onClick={() => onUpdateScore(player.id, -10)}
                  >
                    <Minus className="size-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 hover:bg-grass/20 hover:text-grass-dark"
                    onClick={() => onUpdateScore(player.id, 10)}
                  >
                    <Plus className="size-3" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
