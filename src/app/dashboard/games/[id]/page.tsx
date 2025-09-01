
'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import type { Game } from '@/components/game-card';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users, MapPin, Trophy, UserCircle, DollarSign, Calendar, Info, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';


function GameNotFound() {
    return (
        <div className="flex flex-col items-center justify-center text-center py-12">
            <Trophy className="size-16 text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-2">Juego no encontrado</h2>
            <p className="text-muted-foreground">Lo sentimos, no pudimos encontrar los detalles para este juego.</p>
            <Button asChild className="mt-4">
                <a href="/dashboard/games">Volver a los juegos</a>
            </Button>
        </div>
    )
}

function GameDetailsSkeleton() {
    return (
        <div className="space-y-8">
            <Skeleton className="h-64 md:h-80 rounded-lg -mx-4 md:-mx-6 lg:-mx-8 mt-[-1rem] md:mt-[-1.5rem] lg:mt-[-2rem]" />
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader><Skeleton className="h-6 w-48" /></CardHeader>
                        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {Array.from({ length: 7 }).map((_, i) => <Skeleton key={i} className="h-6 w-full" />)}
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader><Skeleton className="h-6 w-40" /></CardHeader>
                        <CardContent className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                           {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="flex flex-col items-center text-center gap-2">
                                    <Skeleton className="size-10 rounded-full" />
                                    <Skeleton className="h-4 w-16" />
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
                 <div className="space-y-8">
                     <Card><CardContent className="p-6"><Skeleton className="h-24 w-full" /></CardContent></Card>
                    <Card><CardContent className="p-6"><Skeleton className="aspect-video w-full" /></CardContent></Card>
                 </div>
            </div>
        </div>
    )
}


export default function GameDetailsPage() {
    const params = useParams();
    const gameId = params.id as string;
    const [game, setGame] = useState<Game | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!gameId) return;

        const unsub = onSnapshot(doc(db, 'games', gameId), (doc) => {
            if (doc.exists()) {
                setGame({ id: doc.id, ...doc.data() } as Game);
            } else {
                setGame(null);
            }
            setLoading(false);
        });

        return () => unsub();
    }, [gameId]);


    if (loading) {
        return <GameDetailsSkeleton />;
    }

    if (!game) {
        return <GameNotFound />;
    }

    const spotsLeft = game.maxPlayers - game.players;
    const gameDate = game.gameDateTime.toDate();

    return (
        <div className="animate-in fade-in-50 duration-500 space-y-8">
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden -mx-4 md:-mx-6 lg:-mx-8 mt-[-1rem] md:mt-[-1.5rem] lg:mt-[-2rem]">
                <Image
                    src={game.image}
                    alt={game.title}
                    fill
                    objectFit="cover"
                    className="w-full h-full"
                    data-ai-hint={game.dataAiHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 p-4 md:p-6 lg:p-8 w-full">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold text-white">{game.title}</h1>
                    <p className="text-lg md:text-xl text-gray-200 mt-1">{game.subtitle}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-headline">
                                <Info className="size-5 text-primary" />
                                Detalles del Juego
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                            <div className="flex items-center gap-3">
                                {/* game.icon was here */}
                                <span className="text-muted-foreground">Deporte: <span className="font-semibold text-foreground">{game.sport}</span></span>
                            </div>
                            <div className="flex items-center gap-3">
                                <MapPin className="size-4 shrink-0 text-accent" />
                                <span className="text-muted-foreground">Lugar: <span className="font-semibold text-foreground">{game.location}</span></span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Trophy className="size-4 shrink-0 text-accent" />
                                <span className="text-muted-foreground">Nivel: <span className="font-semibold text-foreground">{game.level}</span></span>
                            </div>
                             <div className="flex items-center gap-3">
                                <Users className="size-4 shrink-0 text-accent" />
                                <span className="text-muted-foreground">Género: <span className="font-semibold text-foreground">{game.gender}</span></span>
                            </div>
                            <div className="flex items-center gap-3">
                                <DollarSign className="size-4 shrink-0 text-accent" />
                                <span className="text-muted-foreground">Costo: <span className="font-semibold text-foreground">{game.cost}</span></span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Calendar className="size-4 shrink-0 text-accent" />
                                <span className="text-muted-foreground">Hora: <span className="font-semibold text-foreground">{format(gameDate, "EEEE, dd 'de' MMMM 'a las' hh:mm a", { locale: es })}</span></span>
                            </div>
                            <div className="flex items-center gap-3">
                                <UserCircle className="size-4 shrink-0 text-accent" />
                                <span className="text-muted-foreground">Anfitrión: <span className="font-semibold text-foreground">{game.host}</span></span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-headline">
                                <Users className="size-5 text-primary" />
                                Jugadores ({game.players}/{game.maxPlayers})
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {Array.from({ length: game.players }).map((_, i) => (
                                <div key={i} className="flex flex-col items-center text-center gap-2">
                                    <Avatar>
                                        <AvatarImage src={`https://placehold.co/40x40.png?text=${i + 1}`} alt="Player" data-ai-hint="person avatar" />
                                        <AvatarFallback>P{i + 1}</AvatarFallback>
                                    </Avatar>
                                    <span className="text-xs font-medium">Jugador {i + 1}</span>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 font-headline">
                                <MessageSquare className="size-5 text-primary" />
                                Chat del Juego
                            </CardTitle>
                             <CardDescription>¿Preguntas? ¡Coordina con el equipo aquí!</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-center text-muted-foreground py-8">
                                <p>El chat del juego está en camino.</p>
                                <p className="text-sm">¡Próximamente!</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                             <CardTitle className="font-headline">Únete al Partido</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Cupos disponibles:</span>
                                <span className="font-bold text-lg">{spotsLeft}</span>
                            </div>
                            <Button className="w-full" size="lg" disabled={spotsLeft <= 0} asChild>
                                <Link href="/login">
                                    {spotsLeft > 0 ? `Unirse Ahora (${game.cost})` : 'Juego Lleno'}
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader>
                           <CardTitle className="flex items-center gap-2 font-headline">
                                <MapPin className="size-5 text-primary" />
                                Ubicación
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
                                <p className="text-muted-foreground text-sm">Mapa Próximamente</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
