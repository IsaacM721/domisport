
'use client';

import { useState, useMemo } from 'react';
import { GameCard, type Game } from '@/components/game-card';
import { Orbit, Volleyball, Disc, Waves, CircleDot, Rocket, Footprints, Zap } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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
    dataAiHint: "tennis players",
    host: "Laura F.",
    cost: "RD$500",
    gender: "Femenino"
  },
  {
    id: 7,
    title: "Pádel Nocturno",
    subtitle: "Juego de pádel bajo las luces. Trae tu pala y buena vibra.",
    sport: "Pádel",
    icon: <Zap className="size-4 shrink-0 text-accent" />,
    location: "Padel Zone",
    level: "Intermedio",
    players: 3,
    maxPlayers: 4,
    image: "https://placehold.co/400x200.png",
    dataAiHint: "padel tennis",
    host: "Sofia V.",
    cost: "RD$300",
    gender: "Mixto"
    },
    {
    id: 8,
    title: "Carrera Matutina 5K",
    subtitle: "Corre con nosotros por el malecón. ¡Perfecto para empezar el día!",
    sport: "Running",
    icon: <Footprints className="size-4 shrink-0 text-accent" />,
    location: "Malecón de Santo Domingo",
    level: "Todos",
    players: 15,
    maxPlayers: 30,
    image: "https://placehold.co/400x200.png",
    dataAiHint: "people running",
    host: "Runners Club RD",
    cost: "Gratis",
    gender: "Mixto"
    },
    {
    id: 9,
    title: "Toque de Bandera",
    subtitle: "Fútbol americano sin contacto. ¡Velocidad y estrategia!",
    sport: "Flag Football",
    icon: <Rocket className="size-4 shrink-0 text-accent" />,
    location: "Campo Alterno",
    level: "Principiante",
    players: 7,
    maxPlayers: 10,
    image: "https://placehold.co/400x200.png",
    dataAiHint: "flag football",
    host: "David J.",
    cost: "RD$150",
    gender: "Masculino"
    }
];

const FilterContent = ({ options, value, onValueChange }: { options: {value: string, label: string}[], value: string, onValueChange: (value: string) => void }) => (
    <ToggleGroup type="single" value={value} onValueChange={onValueChange} className="justify-start flex-wrap">
        {options.map(opt => (
            <ToggleGroupItem key={opt.value} value={opt.value} size="sm" variant="outline" className="text-xs h-8">
                {opt.label}
            </ToggleGroupItem>
        ))}
    </ToggleGroup>
);

export default function GamesPage() {
  const [sportFilter, setSportFilter] = useState('all');
  const [genderFilter, setGenderFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [costFilter, setCostFilter] = useState('all');
  
  const sports = useMemo(() => ['all', ...Array.from(new Set(allGames.map(g => g.sport)))], []);

  const filteredGames = useMemo(() => {
    return allGames.filter(game => {
      const sportMatch = sportFilter === 'all' || game.sport === sportFilter;
      const genderMatch = genderFilter === 'all' || game.gender === genderFilter;
      const levelMatch = levelFilter === 'all' || game.level === levelFilter;
      const costMatch = costFilter === 'all' || (costFilter === 'free' && game.cost.toLowerCase() === 'gratis') || (costFilter === 'paid' && game.cost.toLowerCase() !== 'gratis');
      return sportMatch && genderMatch && levelMatch && costMatch;
    });
  }, [sportFilter, genderFilter, levelFilter, costFilter]);
  
  return (
    <div className="animate-in fade-in-50 duration-500 space-y-6">
        <Card>
            <CardContent className="p-4 md:p-6">
                <Tabs defaultValue="sport" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="sport">Deporte</TabsTrigger>
                        <TabsTrigger value="gender">Género</TabsTrigger>
                        <TabsTrigger value="level">Nivel</TabsTrigger>
                        <TabsTrigger value="cost">Costo</TabsTrigger>
                    </TabsList>
                    <TabsContent value="sport" className="pt-4">
                        <FilterContent 
                            options={sports.map(s => ({ value: s, label: s === 'all' ? 'Todos' : s }))}
                            value={sportFilter}
                            onValueChange={(value) => value && setSportFilter(value)}
                        />
                    </TabsContent>
                    <TabsContent value="gender" className="pt-4">
                        <FilterContent 
                            options={[
                                { value: 'all', label: 'Todos' },
                                { value: 'Masculino', label: 'Masculino' },
                                { value: 'Femenino', label: 'Femenino' },
                                { value: 'Mixto', label: 'Mixto' },
                            ]}
                            value={genderFilter}
                            onValueChange={(value) => value && setGenderFilter(value)}
                        />
                    </TabsContent>
                    <TabsContent value="level" className="pt-4">
                        <FilterContent 
                            options={[
                                { value: 'all', label: 'Todos' },
                                { value: 'Principiante', label: 'Principiante' },
                                { value: 'Intermedio', label: 'Intermedio' },
                                { value: 'Avanzado', label: 'Avanzado' },
                            ]}
                            value={levelFilter}
                            onValueChange={(value) => value && setLevelFilter(value)}
                        />
                    </TabsContent>
                    <TabsContent value="cost" className="pt-4">
                         <FilterContent 
                            options={[
                                { value: 'all', label: 'Todos' },
                                { value: 'free', label: 'Gratis' },
                                { value: 'paid', label: 'Pagado' },
                            ]}
                            value={costFilter}
                            onValueChange={(value) => value && setCostFilter(value)}
                        />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
      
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
