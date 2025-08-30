
'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, UserPlus, Trophy, Medal, Gamepad2, Star, MessageCircle, ArrowRight } from 'lucide-react';

interface UserProfile {
    id: number;
    username: string;
    fullName: string;
    avatar: string;
    gamesPlayed: number;
    wins: number;
    ranking: number;
    favoriteSports: string[];
    isFriend: boolean;
}

const allUsers: UserProfile[] = [
    { id: 1, username: 'carlos_r', fullName: 'Carlos Rodriguez', avatar: 'https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzU2NTgzMDc1fDA&ixlib=rb-4.1.0&q=80&w=1080', gamesPlayed: 124, wins: 88, ranking: 1, favoriteSports: ['Fútbol', 'Baloncesto'], isFriend: true },
    { id: 2, username: 'ana_g', fullName: 'Ana Gomez', avatar: 'https://images.unsplash.com/photo-1750535135593-3a8e5def331d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzU2NTgzMDc1fDA&ixlib=rb-4.1.0&q=80&w=1080', gamesPlayed: 98, wins: 65, ranking: 3, favoriteSports: ['Voleibol', 'Yoga'], isFriend: false },
    { id: 3, username: 'luis_m', fullName: 'Luis Martinez', avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzU2NTgzMDc1fDA&ixlib=rb-4.1.0&q=80&w=1080', gamesPlayed: 76, wins: 50, ranking: 5, favoriteSports: ['Fútbol', 'Tenis'], isFriend: true },
    { id: 4, username: 'sofia_v', fullName: 'Sofia Vergara', avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzU2NTgzMDc1fDA&ixlib=rb-4.1.0&q=80&w=1080', gamesPlayed: 150, wins: 120, ranking: 2, favoriteSports: ['Pádel', 'Running'], isFriend: false },
    { id: 5, username: 'jorge_s', fullName: 'Jorge Soler', avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzU2NTgzMDc1fDA&ixlib=rb-4.1.0&q=80&w=1080', gamesPlayed: 55, wins: 30, ranking: 10, favoriteSports: ['Baloncesto', 'Béisbol'], isFriend: true },
    { id: 6, username: 'laura_f', fullName: 'Laura Fernandez', avatar: 'https://images.unsplash.com/photo-1750535135645-005e250ff210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzU2NTgzMDc1fDA&ixlib=rb-4.1.0&q=80&w=1080', gamesPlayed: 82, wins: 70, ranking: 4, favoriteSports: ['Tenis', 'Voleibol'], isFriend: false },
];


export function FriendFinder() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredUsers = useMemo(() => {
        if (!searchTerm) return allUsers;
        return allUsers.filter(user =>
            user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.fullName.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Encuentra a tus Amigos</CardTitle>
                    <CardDescription>Busca a otros jugadores por su nombre de usuario o nombre completo.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            placeholder="Buscar jugadores..."
                            className="pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-8">
                 <div>
                    <h2 className="text-2xl font-headline font-bold mb-4">Comunidades</h2>
                     <div className="grid gap-6 md:grid-cols-2">
                        <Card className="flex flex-col transform hover:-translate-y-1 transition-transform duration-200 ease-in-out">
                            <CardHeader>
                                <div className="flex items-center gap-4">
                                     <div className="bg-primary/10 p-3 rounded-full">
                                        <MessageCircle className="size-6 text-primary" />
                                     </div>
                                     <CardTitle className="font-headline text-2xl">Fútbol en SD</CardTitle>
                                </div>
                                <CardDescription className="pt-2">Únete a la comunidad de fútbol en Santo Domingo para organizar partidos y conocer gente.</CardDescription>
                            </CardHeader>
                            <CardFooter className="mt-auto">
                                <Button className="w-full">
                                     Unirse al Grupo <ArrowRight className="ml-2" />
                                </Button>
                            </CardFooter>
                        </Card>
                         <Card className="flex flex-col transform hover:-translate-y-1 transition-transform duration-200 ease-in-out">
                            <CardHeader>
                                <div className="flex items-center gap-4">
                                     <div className="bg-primary/10 p-3 rounded-full">
                                        <MessageCircle className="size-6 text-primary" />
                                     </div>
                                     <CardTitle className="font-headline text-2xl">Pádel Mixto</CardTitle>
                                </div>
                                <CardDescription className="pt-2">Grupo para organizar partidos de pádel mixtos. ¡Todos los niveles son bienvenidos!</CardDescription>
                            </CardHeader>
                            <CardFooter className="mt-auto">
                                <Button className="w-full">
                                     Unirse al Grupo <ArrowRight className="ml-2" />
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </div>

                <div>
                     <h2 className="text-2xl font-headline font-bold mb-4">Jugadores</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {filteredUsers.map(user => (
                            <Card key={user.id} className="flex flex-col">
                                <CardHeader className="items-center text-center">
                                     <Avatar className="h-24 w-24 mb-4 border-2 border-primary">
                                        <AvatarImage src={user.avatar} alt={user.fullName} data-ai-hint="person avatar" />
                                        <AvatarFallback>{user.fullName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                    </Avatar>
                                    <CardTitle className="font-headline text-xl">{user.fullName}</CardTitle>
                                    <CardDescription>@{user.username}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-4">
                                    <div className="flex justify-around text-center text-sm">
                                        <div className="flex flex-col items-center">
                                            <Gamepad2 className="h-5 w-5 mb-1 text-primary" />
                                            <span className="font-bold">{user.gamesPlayed}</span>
                                            <span className="text-muted-foreground text-xs">Partidos</span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <Trophy className="h-5 w-5 mb-1 text-primary" />
                                            <span className="font-bold">{user.wins}</span>
                                            <span className="text-muted-foreground text-xs">Victorias</span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <Medal className="h-5 w-5 mb-1 text-primary" />
                                            <span className="font-bold">#{user.ranking}</span>
                                            <span className="text-muted-foreground text-xs">Ranking</span>
                                        </div>
                                    </div>
                                    <div className="pt-4 text-center">
                                        <h4 className="font-semibold text-sm mb-2">Deportes Favoritos</h4>
                                        <div className="flex gap-2 justify-center flex-wrap">
                                            {user.favoriteSports.map(sport => (
                                                <Badge key={sport} variant="secondary">{sport}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button className="w-full" variant={user.isFriend ? 'secondary' : 'default'}>
                                        {user.isFriend ? (
                                            <>
                                            <Star className="mr-2 h-4 w-4" />
                                            Amigos
                                            </>
                                        ) : (
                                            <>
                                            <UserPlus className="mr-2 h-4 w-4" />
                                            Añadir Amigo
                                            </>
                                        )}
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                         {filteredUsers.length === 0 && (
                            <div className="text-center col-span-full py-12">
                                <p className="text-muted-foreground">No se encontraron jugadores. ¡Prueba con otro nombre!</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
