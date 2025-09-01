
'use client';

import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, MapPin, Trophy, UserCircle, Calendar } from 'lucide-react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Timestamp } from 'firebase/firestore';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export interface Game {
  id: string; // Firestore IDs are strings
  title: string;
  subtitle: string;
  sport: string;
  icon?: ReactNode;
  location: string;
  level: string;
  players: number;
  maxPlayers: number;
  image: string;
  dataAiHint: string;
  host: string;
  cost: string;
  gender: 'Masculino' | 'Femenino' | 'Mixto';
  gameDateTime: Timestamp;
}

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  const spotsLeft = game.maxPlayers - game.players;
  const gameDate = game.gameDateTime.toDate();

  return (
    <Card className="flex flex-col overflow-hidden transform hover:-translate-y-1 transition-transform duration-200 ease-in-out">
      <CardHeader className="p-0 relative">
        <Link href={`/dashboard/games/${game.id}`}>
          <Image
            src={game.image}
            alt={game.title}
            width={400}
            height={200}
            className="w-full h-40 object-cover"
            data-ai-hint={game.dataAiHint}
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </Link>
        <div className="absolute bottom-0 p-4">
          <CardTitle className="font-headline text-2xl text-white">{game.title}</CardTitle>
          <CardDescription className="text-gray-200">{game.subtitle}</CardDescription>
        </div>
        <Badge className="absolute top-2 right-2" variant={game.cost.toLowerCase() === 'gratis' ? 'secondary' : 'default'}>{game.cost}</Badge>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
         <Link href={`/dashboard/games/${game.id}`} className="flex flex-col gap-3">
           <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {/* Sport Icon can be mapped here based on game.sport */}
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
            <Calendar className="size-4 shrink-0 text-accent" />
            <span>{format(gameDate, "EEE dd MMM '·' hh:mm a", { locale: es })}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="size-4 shrink-0" />
            <span>{game.players} / {game.maxPlayers} jugadores</span>
          </div>
        </Link>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" asChild>
          <Link href={`/dashboard/games/${game.id}`}>
            {spotsLeft > 0 ? `Unirse (${spotsLeft} cupos)` : 'Juego Lleno'}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
