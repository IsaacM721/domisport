
'use client';

import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, MapPin, Trophy, UserCircle, DollarSign, Calendar } from 'lucide-react';
import type { ReactNode } from 'react';

export interface Game {
  id: number;
  title: string;
  subtitle: string;
  sport: string;
  icon: ReactNode;
  location: string;
  level: string;
  players: number;
  maxPlayers: number;
  image: string;
  hashtags: string[];
  dataAiHint: string;
  host: string;
  cost: string;
  gender: 'Masculino' | 'Femenino' | 'Mixto';
}

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  const spotsLeft = game.maxPlayers - game.players;
  return (
    <Card className="flex flex-col overflow-hidden transform hover:-translate-y-1 transition-transform duration-200 ease-in-out">
      <CardHeader className="p-0 relative">
        <Image
          src={game.image}
          alt={game.title}
          width={400}
          height={200}
          className="w-full h-40 object-cover"
          data-ai-hint={game.dataAiHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 p-4">
          <CardTitle className="font-headline text-2xl text-white">{game.title}</CardTitle>
          <CardDescription className="text-gray-200">{game.subtitle}</CardDescription>
        </div>
        <Badge className="absolute top-2 right-2" variant={game.gender === 'Femenino' ? 'destructive' : game.gender === 'Masculino' ? 'secondary' : 'default' }>{game.gender}</Badge>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <div className="flex flex-col gap-3">
           <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {game.icon}
            <span className="font-semibold">{game.sport}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0 text-accent" />
            <span>{game.location}</span>
          </div>
           <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Trophy className="size-4 shrink-0 text-accent" />
            <span>Nivel: {game.level}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <UserCircle className="size-4 shrink-0 text-accent" />
            <span>Anfitrión: {game.host}</span>
          </div>
           <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <DollarSign className="size-4 shrink-0 text-accent" />
            <span>Costo: {game.cost}</span>
          </div>
           <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="size-4 shrink-0 text-accent" />
            <span>Mañana, 7:00 PM</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="size-4 shrink-0" />
            <span>{game.players} / {game.maxPlayers} jugadores</span>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
            {game.hashtags.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-accent/20 text-accent-foreground">{tag}</Badge>
            ))}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full">
          {spotsLeft > 0 ? `Unirse (${spotsLeft} cupos)` : 'Juego Lleno'}
        </Button>
      </CardFooter>
    </Card>
  );
}
