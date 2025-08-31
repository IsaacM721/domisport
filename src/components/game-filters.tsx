
'use client';

import { useState, useMemo } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { allGames } from '@/lib/game-data';

const FilterContent = ({ options, value, onValueChange }: { options: {value: string, label: string}[], value: string[], onValueChange: (value: string[]) => void }) => (
    <ToggleGroup type="multiple" value={value} onValueChange={onValueChange} variant="outline" className="justify-start flex-wrap">
        {options.map(opt => (
            <ToggleGroupItem key={opt.value} value={opt.value} size="sm" variant="outline" className="text-xs h-8">
                {opt.label}
            </ToggleGroupItem>
        ))}
    </ToggleGroup>
);

export function GameFilters() {
  const [sportFilters, setSportFilters] = useState<string[]>([]);
  const [genderFilters, setGenderFilters] = useState<string[]>([]);
  const [levelFilters, setLevelFilters] = useState<string[]>([]);
  const [costFilters, setCostFilters] = useState<string[]>([]);
  
  const sports = useMemo(() => [...Array.from(new Set(allGames.map(g => g.sport)))], []);

  return (
    <div className="p-2">
      <Accordion type="multiple" className="w-full">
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
    </div>
  );
}
