
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GameCard, type Game } from '@/components/game-card';
import { allGames } from '@/lib/game-data';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Camera, User, BarChart, Trophy, Shield, CreditCard } from 'lucide-react';

// Get a subset of games the user has joined
const joinedGames: Game[] = allGames.slice(0, 2);

export default function ProfilePage() {
  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <h1 className="text-3xl font-headline font-bold">Mi Perfil</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
            <Card>
                <CardHeader className="items-center text-center">
                    <div className="relative">
                        <Avatar className="h-32 w-32 border-4 border-primary">
                            <AvatarImage src="https://placehold.co/128x128.png" alt="Big Bro" data-ai-hint="profile avatar" />
                            <AvatarFallback>BB</AvatarFallback>
                        </Avatar>
                         <Button size="icon" className="absolute bottom-1 right-1 rounded-full h-8 w-8">
                            <Camera className="h-4 w-4" />
                            <span className="sr-only">Change Photo</span>
                        </Button>
                    </div>
                    <CardTitle className="font-headline text-2xl pt-4">Big Bro</CardTitle>
                    <CardDescription>@bigbro</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div>
                        <Label htmlFor="name">Nombre</Label>
                        <Input id="name" defaultValue="Big Bro" />
                    </div>
                     <div>
                        <Label htmlFor="level">Nivel Principal</Label>
                        <Select defaultValue="intermedio">
                            <SelectTrigger id="level">
                                <SelectValue placeholder="Selecciona tu nivel" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="principiante">Principiante</SelectItem>
                                <SelectItem value="intermedio">Intermedio</SelectItem>
                                <SelectItem value="avanzado">Avanzado</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Button className="w-full">Guardar Cambios</Button>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline">
                        <BarChart className="size-5 text-primary" />
                        Mis Estadísticas
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground flex items-center gap-2"><Trophy className="size-4" /> Partidos Ganados</span>
                        <span className="font-bold">42</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground flex items-center gap-2"><Shield className="size-4" /> Reputación</span>
                        <span className="font-bold text-green-500">Excelente</span>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline">
                        <CreditCard className="size-5 text-primary" />
                        Método de Pago
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div>
                        <Label htmlFor="card-name">Nombre en la Tarjeta</Label>
                        <Input id="card-name" placeholder="Juan Pérez" />
                    </div>
                    <div>
                        <Label htmlFor="card-number">Número de Tarjeta</Label>
                        <Input id="card-number" placeholder="**** **** **** 1234" />
                    </div>
                    <div className="flex gap-4">
                        <div className="w-1/2">
                            <Label htmlFor="expiry">Expira (MM/AA)</Label>
                            <Input id="expiry" placeholder="12/28" />
                        </div>
                        <div className="w-1/2">
                            <Label htmlFor="cvc">CVC</Label>
                            <Input id="cvc" placeholder="123" />
                        </div>
                    </div>
                    <Button className="w-full">Guardar Tarjeta</Button>
                </CardContent>
            </Card>

        </div>

        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Mis Próximos Juegos</CardTitle>
                    <CardDescription>Estos son los juegos en los que te has anotado. ¡Prepárate para la acción!</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {joinedGames.length > 0 ? (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                            {joinedGames.map(game => (
                                <GameCard key={game.id} game={game} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-muted-foreground">
                            <p>Aún no te has unido a ningún juego.</p>
                            <Button variant="link" asChild>
                                <a href="/dashboard/games">¡Encuentra uno ahora!</a>
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
