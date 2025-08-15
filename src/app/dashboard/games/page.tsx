import { GameCard, type Game } from '@/components/game-card';
import { Futbol, Volleyball } from 'lucide-react';
import { FrisbeeIcon } from '@/components/icons';

const games: Game[] = [
  {
    id: 1,
    title: "Sunset Soccer Showdown",
    subtitle: "Casual 5-a-side match as the sun goes down. All welcome!",
    sport: "Soccer",
    icon: <Futbol className="size-4 shrink-0 text-accent" />,
    location: "City Park, Field 2",
    level: "Intermediate",
    players: 8,
    maxPlayers: 10,
    image: "https://placehold.co/400x200.png",
    hashtags: ["#Soccer", "#PickupSoccer", "#CityPark", "#5v5"],
  },
  {
    id: 2,
    title: "Beach Volleyball Rally",
    subtitle: "Spike it like it's hot! Fun and friendly games on the sand.",
    sport: "Volleyball",
    icon: <Volleyball className="size-4 shrink-0 text-accent" />,
    location: "North Beach Courts",
    level: "Beginner",
    players: 5,
    maxPlayers: 8,
    image: "https://placehold.co/400x200.png",
    hashtags: ["#Volleyball", "#BeachVibes", "#NorthBeach", "#FunInTheSun"],
  },
  {
    id: 3,
    title: "Ultimate Frisbee Flow",
    subtitle: "Huck it, catch it, score it. Fast-paced ultimate action.",
    sport: "Ultimate Frisbee",
    icon: <FrisbeeIcon className="size-4 shrink-0 text-accent" />,
    location: "University Fields",
    level: "Advanced",
    players: 12,
    maxPlayers: 14,
    image: "https://placehold.co/400x200.png",
    hashtags: ["#UltimateFrisbee", "#HuckIt", "#DiscLife", "#CollegeTown"],
  },
   {
    id: 4,
    title: "Midday Kickabout",
    subtitle: "Lunch break soccer session to recharge your day.",
    sport: "Soccer",
    icon: <Futbol className="size-4 shrink-0 text-accent" />,
    location: "Downtown Rec Center",
    level: "All Levels",
    players: 3,
    maxPlayers: 12,
    image: "https://placehold.co/400x200.png",
    hashtags: ["#LunchtimeSoccer", "#SoccerBreak", "#Downtown", "#AllLevels"],
  },
];

export default function GamesPage() {
  return (
    <div className="animate-in fade-in-50 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}
