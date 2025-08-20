
'use client';

import { useState } from 'react';
import { GameCard, type Game } from '@/components/game-card';
import { Orbit, Volleyball, Disc, Waves, CircleDot, Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';

const allGames: Game[] = [
  {
    id: 1,
    title: "Fútbol al Atardecer",
    subtitle: "Partido amistoso de 5v5 mientras cae el sol. ¡Todos bienvenidos!",
    sport: "Fútbol",
    icon: <Orbit className="size-4 shrink-0 text-accent" />,
    location: "Parque Mirador Sur",
    level: "Intermedio",
    players: 8,
    maxPlayers: 10,
    image: "https://placehold.co/400x200.png",
    hashtags: ["#Futbol", "#Picadito", "#MiradorSur", "#5v5"],
    dataAiHint: "soccer game action",
    host: "Carlos R.",
    cost: "Gratis",
    gender: "Mixto"
  },
  {
    id: 2,
    title: "Voleibol Playero",
    subtitle: "¡Remata con todo! Juegos divertidos y amistosos en la arena.",
    sport: "Voleibol",
    icon: <Volleyball className="size-4 shrink-0 text-accent" />,
    location: "Playa de Boca Chica",
    level: "Principiante",
    players: 5,
    maxPlayers: 8,
    image: "https://placehold.co/400x200.png",
    hashtags: ["#Voleibol", "#Playeros", "#BocaChica", "#SolYPlaya"],
    dataAiHint: "beach volleyball",
    host: "Ana G.",
    cost: "RD$200",
    gender: "Mixto"
  },
  {
    id: 3,
    title: "Ultimate Frisbee",
    subtitle: "Lánzalo, atrápalo, anota. Acción rápida de Ultimate.",
    sport: "Ultimate Frisbee",
    icon: <Disc className="size-4 shrink-0 text-accent" />,
    location: "Jardín Botánico",
    level: "Avanzado",
    players: 12,
    maxPlayers: 14,
    image: "https://placehold.co/400x200.png",
    hashtags: ["#UltimateFrisbee", "#Disco", "#Botanico", "#SantoDomingo"],
    dataAiHint: "ultimate frisbee game",
    host: "Michael P.",
    cost: "Gratis",
    gender: "Mixto"
  },
   {
    id: 4,
    title: "Picadito de Mediodía",
    subtitle: "Sesión de fútbol en la pausa del almuerzo para recargar energías.",
    sport: "Fútbol",
    icon: <Orbit className="size-4 shrink-0 text-accent" />,
    location: "Centro Olímpico",
    level: "Todos",
    players: 3,
    maxPlayers: 12,
    image: "https://placehold.co/400x200.png",
    hashtags: ["#FutbolMediodia", "#PausaActiva", "#CentroOlimpico"],
    dataAiHint: "people playing soccer",
    host: "Luis M.",
    cost: "Gratis",
    gender: "Masculino"
  },
  {
    id: 5,
    title: "Baloncesto al Anochecer",
    subtitle: "3 pa' 3 de baloncesto. ¡Trae tu mejor juego!",
    sport: "Baloncesto",
    icon: <CircleDot className="size-4 shrink-0 text-accent" />,
    location: "Cancha de Los Prados",
    level: "Intermedio",
    players: 4,
    maxPlayers: 6,
    image: "https://placehold.co/400x200.png",
    hashtags: ["#Baloncesto", "#3v3", "#Streetball", "#LosPrados"],
    dataAiHint: "basketball court",
    host: "Jorge S.",
    cost: "RD$100",
    gender: "Masculino"
  },
  {
    id: 6,
    title: "Saque y Volea",
    subtitle: "Partido amistoso de dobles en tenis. Todos los niveles son bienvenidos.",
    sport: "Tenis",
    icon: <Waves className="size-4 shrink-0 text-accent" />,
    location: "Club Naco",
    level: "Todos",
    players: 2,
    maxPlayers: 4,
    image: "https://placehold.co/400x200.png",
    hashtags: ["#Tenis", "#Dobles", "#ClubNaco", "#Amistoso"],
    dataAiHint: "tennis players",
    host: "Laura F.",
    cost: "RD$500",
    gender: "Femenino"
  }
];

export default function GamesPage() {
  const [games, setGames] = useState<Game[]>(allGames);
  const [locationFilter, setLocationFilter] = useState('');

  // Dummy filter handlers for now
  const handleFilterChange = () => {
    // In a real app, you would filter `allGames` based on all filter values
    // and then call `setGames` with the result.
    let filteredGames = allGames;
    if (locationFilter) {
      filteredGames = filteredGames.filter(game =>
        game.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }
    setGames(filteredGames);
  };
  
  return (
    <div className="animate-in fade-in-50 duration-500 space-y-6">
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input 
                  placeholder="Filtrar por ubicación..."
                  className="pl-9"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                />
              </div>
            </div>
            <Select>
              <SelectTrigger><SelectValue placeholder="Género" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Cualquiera</SelectItem>
                <SelectItem value="male">Masculino</SelectItem>
                <SelectItem value="female">Femenino</SelectItem>
                <SelectItem value="mixed">Mixto</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger><SelectValue placeholder="Nivel de Habilidad" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="beginner">Principiante</SelectItem>
                <SelectItem value="intermediate">Intermedio</SelectItem>
                <SelectItem value="advanced">Avanzado</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger><SelectValue placeholder="Costo" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Cualquiera</SelectItem>
                <SelectItem value="free">Gratis</SelectItem>
                <SelectItem value="paid">Pagado</SelectItem>
              </SelectContent>
            </Select>
          </div>
           <div className="mt-4 flex justify-end">
            <Button onClick={handleFilterChange}>
              <Filter className="mr-2 size-4"/>
              Aplicar Filtros
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
       {games.length === 0 && (
        <div className="text-center col-span-full py-12">
            <p className="text-muted-foreground">No se encontraron juegos con esos filtros. ¡Intenta con otros!</p>
        </div>
      )}
    </div>
  );
}
