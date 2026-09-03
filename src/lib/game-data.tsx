

import { Timestamp } from 'firebase/firestore';
import type { Game } from '@/components/game-card';
import { Orbit, Volleyball, Disc, Waves, CircleDot, Rocket, Footprints, Zap, Diamond } from 'lucide-react';
import { YogaIcon } from '@/components/icons';

// This data is now for reference and will be removed soon.
export const allGames: Game[] = [
  {
    id: "1",
    title: "Fútbol al Atardecer",
    subtitle: "Partido amistoso de 5v5 mientras cae el sol. ¡Todos bienvenidos!",
    sport: "Fútbol",
    icon: <Orbit className="size-4 shrink-0 text-accent" />,
    location: "Parque Mirador Sur",
    level: "Intermedio",
    players: 8,
    maxPlayers: 10,
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&h=200&fit=crop",
    dataAiHint: "soccer game action",
    host: "Carlos R.",
    cost: "Gratis",
    gender: "Mixto",
    gameDateTime: Timestamp.fromDate(new Date()),
  },
];
