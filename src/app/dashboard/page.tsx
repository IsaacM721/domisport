
'use client';

import { useState, useMemo }from 'react';
import { GameCard } from '@/components/game-card';
import { allGames } from '@/lib/game-data';

export default function DashboardPage() {
  const [sportFilters, setSportFilters] = useState<string[]>([]);
  const [genderFilters, setGenderFilters] = useState<string[]>([]);
  const [levelFilters, setLevelFilters] = useState<string[]>([]);
  const [costFilters, setCostFilters] = useState<string[]>([]);

  const filteredGames = useMemo(() => {
    return allGames.filter(game => {
      const sportMatch = sportFilters.length === 0 || sportFilters.includes(game.sport);
      const genderMatch = genderFilters.length === 0 || genderFilters.includes(game.gender);
      const levelMatch = levelFilters.length === 0 || levelFilters.includes(game.level);
      const costMatch = costFilters.length === 0 || 
                        (costFilters.includes('free') && game.cost.toLowerCase() === 'gratis') ||
                        (costFilters.includes('paid') && game.cost.toLowerCase() !== 'gratis');
      
      return sportMatch && genderMatch && levelMatch && costMatch;
    });
  }, [sportFilters, genderFilters, levelFilters, costFilters]);
  
  return (
    <div className="animate-in fade-in-50 duration-500 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
       {filteredGames.length === 0 && (
        <div className="text-center col-span-full py-12">
            <p className="text-muted-foreground">No se encontraron juegos con esos filtros. ¡Intenta con otros!</p>
        </div>
      )}
    </div>
  );
}
