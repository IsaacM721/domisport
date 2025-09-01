
'use client';

import { useState, useMemo, useEffect }from 'react';
import { GameCard, type Game } from '@/components/game-card';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot, where, Timestamp } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [sportFilters, setSportFilters] = useState<string[]>([]);
  const [genderFilters, setGenderFilters] = useState<string[]>([]);
  const [levelFilters, setLevelFilters] = useState<string[]>([]);
  const [costFilters, setCostFilters] = useState<string[]>([]);

  useEffect(() => {
    const gamesCollection = collection(db, 'games');
    // Query for games that are happening in the future
    const q = query(
      gamesCollection,
      where('gameDateTime', '>=', Timestamp.now()),
      orderBy('gameDateTime', 'asc')
    );
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const gamesData: Game[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        gamesData.push({
          id: doc.id,
          title: data.title,
          subtitle: data.subtitle,
          sport: data.sport,
          location: "Ubicación desde Link", // Placeholder
          level: data.level,
          players: data.playerCount,
          maxPlayers: data.maxPlayers,
          image: data.image,
          dataAiHint: data.dataAiHint,
          host: data.host,
          cost: data.cost,
          gender: data.gender,
          gameDateTime: data.gameDateTime,
        } as Game);
      });
      setGames(gamesData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching games:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);


  const filteredGames = useMemo(() => {
    return games.filter(game => {
      const sportMatch = sportFilters.length === 0 || sportFilters.includes(game.sport);
      const genderMatch = genderFilters.length === 0 || genderFilters.includes(game.gender);
      const levelMatch = levelFilters.length === 0 || levelFilters.includes(game.level);
      const costMatch = costFilters.length === 0 || 
                        (costFilters.includes('free') && game.cost.toLowerCase() === 'gratis') ||
                        (costFilters.includes('paid') && game.cost.toLowerCase() !== 'gratis');
      
      return sportMatch && genderMatch && levelMatch && costMatch;
    });
  }, [games, sportFilters, genderFilters, levelFilters, costFilters]);
  
  if (loading) {
    return (
      <div className="animate-in fade-in-50 duration-500 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
             <div key={i} className="flex flex-col space-y-3">
              <Skeleton className="h-[200px] w-full rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
  
  return (
    <div className="animate-in fade-in-50 duration-500 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
       {filteredGames.length === 0 && !loading && (
        <div className="text-center col-span-full py-12">
            <p className="text-muted-foreground">No se encontraron juegos con esos filtros. ¡Intenta con otros o crea uno!</p>
        </div>
      )}
    </div>
  );
}
