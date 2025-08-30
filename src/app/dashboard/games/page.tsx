
'use client';

import { useState, useMemo }from 'react';
import { GameCard } from '@/components/game-card';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { allGames } from '@/lib/game-data';

const FilterContent = ({ options, value, onValueChange }: { options: {value: string, label: string}[], value: string[], onValueChange: (value: string[]) => void }) => (
    <ToggleGroup type="multiple" value={value} onValueChange={onValueChange} className="justify-start flex-wrap">
        {options.map(opt => (
            <ToggleGroupItem key={opt.value} value={opt.value} size="sm" variant="outline" className="text-xs h-8">
                {opt.label}
            </ToggleGroupItem>
        ))}
    </ToggleGroup>
);

export default function GamesPage() {
  const [sportFilters, setSportFilters] = useState<string[]>([]);
  const [genderFilters, setGenderFilters] = useState<string[]>([]);
  const [levelFilters, setLevelFilters] = useState<string[]>([]);
  const [costFilters, setCostFilters] = useState<string[]>([]);

  const sports = useMemo(() => [...Array.from(new Set(allGames.map(g => g.sport)))], []);

  const filteredGames = useMemo(() => {
    return allGames.filter(game => {
      const sportMatch = sportFilters.length === 0 || sportFilters.includes(game.sport);
      const genderMatch = genderFilters.length === 0 || genderFilters.includes(game.gender);
      const levelMatch = levelFilters.length === 0 || levelFilters.includes(game.level);
      const costMatch = costFilters.length === 0 || 
                        (costFilters.includes('free') && game.cost.toLowerCase() === 'gratis') ||
                        (costFilters.includes('paid') && game.cost.toLowerCase() !== 'gratis');
      
      const noCostFilter = !costFilters.includes('free') && !costFilters.includes('paid');

      return sportMatch && genderMatch && levelMatch && (costMatch || noCostFilter);
    });
  }, [sportFilters, genderFilters, levelFilters, costFilters]);
  
  return (
    <div className="animate-in fade-in-50 duration-500 space-y-6">
        <Card>
            <CardContent className="p-4 md:p-6">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="sport">
                    <AccordionTrigger>Deporte</AccordionTrigger>
                    <AccordionContent>
                       <FilterContent 
                            options={sports.map(s => ({ value: s, label: s }))}
                            value={sportFilters}
                            onValueChange={setSportFilters}
                        />
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="gender">
                    <AccordionTrigger>Género</AccordionTrigger>
                    <AccordionContent>
                      <FilterContent 
                            options={[
                                { value: 'Masculino', label: 'Masculino' },
                                { value: 'Femenino', label: 'Femenino' },
                                { value: 'Mixto', label: 'Mixto' },
                            ]}
                            value={genderFilters}
                            onValueChange={setGenderFilters}
                        />
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="level">
                    <AccordionTrigger>Nivel</AccordionTrigger>
                    <AccordionContent>
                       <FilterContent 
                            options={[
                                { value: 'Principiante', label: 'Principiante' },
                                { value: 'Intermedio', label: 'Intermedio' },
                                { value: 'Avanzado', label: 'Avanzado' },
                            ]}
                            value={levelFilters}
                            onValueChange={setLevelFilters}
                        />
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="cost">
                    <AccordionTrigger>Costo</AccordionTrigger>
                    <AccordionContent>
                        <FilterContent 
                            options={[
                                { value: 'free', label: 'Gratis' },
                                { value: 'paid', label: 'Pagado' },
                            ]}
                            value={costFilters}
                            onValueChange={setCostFilters}
                        />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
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
