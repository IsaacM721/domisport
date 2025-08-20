
'use client';

import { useState, useMemo } from 'react';
import { GameCard } from '@/components/game-card';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { allGames } from '@/lib/game-data';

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
