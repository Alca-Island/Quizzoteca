import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Plus, Trash2, Play, Users } from 'lucide-react';
import type { Player } from '../../types/game';

interface PlayerSetupProps {
  onStart: (players: Player[]) => void;
  onBack: () => void;
}

export function PlayerSetup({ onStart, onBack }: PlayerSetupProps) {
  const [players, setPlayers] = useState<Player[]>([]);
  const [newName, setNewName] = useState('');

  const handleAddPlayer = () => {
    if (newName.trim()) {
      setPlayers([
        ...players,
        {
          id: Math.random().toString(36).substring(2, 9),
          name: newName.trim(),
          score: 0,
        },
      ]);
      setNewName('');
    }
  };

  const handleRemovePlayer = (id: string) => {
    setPlayers(players.filter((p) => p.id !== id));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddPlayer();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Card className="w-full max-w-md bg-paper-dim border-outline   ">
        <CardHeader className="text-center">
          <div className="mx-auto size-12 rounded-full bg-grass/20 flex items-center justify-center mb-4">
            <Users className="size-6 text-grass-dark" />
          </div>
          <CardTitle className="text-2xl font-bold text-earth">Who is playing?</CardTitle>
          <p className="text-earth-muted text-sm">Add contestants to track their scores.</p>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex gap-2">
            <Input
              placeholder="Enter player name..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-paper border-outline text-earth focus:ring-grass/50"
            />
            <Button onClick={handleAddPlayer} variant="secondary">
              <Plus className="size-4" />
            </Button>
          </div>

          <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {players.length === 0 && (
              <div className="text-center py-8 text-earth-muted border border-dashed border-outline rounded-none">
                No players added yet
              </div>
            )}

            {players.map((player) => (
              <div
                key={player.id}
                className="flex items-center justify-between p-3 rounded-none bg-paper border border-outline group"
              >
                <span className="font-medium text-earth">{player.name}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemovePlayer(player.id)}
                  className="size-8 text-earth-muted opacity-100 transition-all group-hover:opacity-100 group-focus-within:opacity-100 hover:bg-brick/10 hover:text-brick sm:opacity-0"
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>

        <CardFooter className="flex gap-3">
          <Button variant="ghost" onClick={onBack} className="flex-1">
            Back
          </Button>
          <Button
            onClick={() => onStart(players)}
            variant="premium"
            className="flex-1 gap-2"
            disabled={players.length === 0}
          >
            <Play className="size-4" />
            Start Game
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
