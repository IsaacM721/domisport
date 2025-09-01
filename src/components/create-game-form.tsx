
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { getGameTitleSuggestion, getEnhancedDescription } from '@/lib/actions';
import { Sparkles, Loader2, Calendar as CalendarIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { useAuth } from '@/hooks/use-auth';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar } from './ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const formSchema = z.object({
  sport: z.string({ required_error: 'Por favor selecciona un deporte.' }),
  location: z.string().url('Por favor, introduce un enlace válido de Google Maps o Waze.').refine(
    (url) => /^(https?:\/\/(?:www\.)?(?:google\.com\/maps|goo\.gl\/maps|maps\.app\.goo\.gl|waze\.com\/(?:ul|live-map)))/.test(url),
    'El enlace debe ser de Google Maps o Waze.'
  ),
  level: z.string({ required_error: 'Por favor selecciona un nivel.' }),
  gameDateTime: z.date({ required_error: 'Por favor selecciona una fecha y hora.' }),
  maxPlayers: z.coerce.number().min(2, 'Se necesitan al menos 2 jugadores.'),
  gender: z.string({ required_error: 'Por favor selecciona un género.' }),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres.'),
  cost: z.string().min(1, 'El costo es requerido'),
});

type FormData = z.infer<typeof formSchema>;

export function CreateGameForm() {
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sport: '',
      location: '',
      level: '',
      maxPlayers: 10,
      gender: '',
      description: '',
      cost: 'Gratis'
    },
  });

  const handleSuggest = async () => {
    const { description, sport } = form.getValues();
    if (!description || !sport) {
      toast({
        title: '¡Un momento!',
        description: 'Por favor, completa la descripción y el deporte para que pueda ayudarte.',
        variant: 'destructive',
      });
      return;
    }

    setIsSuggesting(true);
    try {
      const result = await getEnhancedDescription({ sport, description });
      form.setValue('description', result.enhancedDescription, { shouldValidate: true });
      toast({
        title: "¡Listo!",
        description: "He mejorado la descripción de tu juego.",
      });
    } catch (error) {
      console.error('Error suggesting game description:', error);
      toast({
        title: '¡Uy!',
        description: 'Algo salió mal al obtener sugerencias. Por favor, intenta de nuevo.',
        variant: 'destructive',
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const onSubmit = async (data: FormData) => {
    if (!user) {
        toast({
            title: '¡Error!',
            description: 'Debes iniciar sesión para crear un juego.',
            variant: 'destructive',
        });
        return;
    }

    setIsSubmitting(true);
    try {
        const titleSuggestion = await getGameTitleSuggestion({
          ...data,
          description: data.description,
        });

        const finalGameData = {
            ...data,
            ...titleSuggestion,
            gameDateTime: Timestamp.fromDate(data.gameDateTime),
            host: user.displayName || 'Anónimo',
            hostId: user.uid,
            players: [user.uid], // The host is the first player
            playerCount: 1,
            createdAt: Timestamp.now(),
            image: 'https://placehold.co/400x200.png',
            dataAiHint: data.sport.toLowerCase(),
        };
        
        await addDoc(collection(db, 'games'), finalGameData);
        
        toast({
          title: '¡Juego Creado!',
          description: 'Tu juego ha sido creado con éxito. ¡A reunir al equipo!',
        });
        form.reset();
    } catch (error) {
        console.error('Error creating game:', error);
        toast({
            title: '¡Error!',
            description: 'No se pudo crear el juego. Inténtalo de nuevo.',
            variant: 'destructive',
        });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Detalles del Juego</CardTitle>
        <CardDescription>Primero, dame los detalles de tu juego. ¡Luego, te ayudaré a darle un toque especial!</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="sport"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Deporte</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Selecciona un deporte" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Fútbol">Fútbol</SelectItem>
                        <SelectItem value="Voleibol">Voleibol</SelectItem>
                        <SelectItem value="Baloncesto">Baloncesto</SelectItem>
                        <SelectItem value="Tenis">Tenis</SelectItem>
                        <SelectItem value="Pádel">Pádel</SelectItem>
                        <SelectItem value="Running">Running</SelectItem>
                        <SelectItem value="Yoga">Yoga</SelectItem>
                        <SelectItem value="Ultimate Frisbee">Ultimate Frisbee</SelectItem>
                        <SelectItem value="Fútbol Americano">Fútbol Americano</SelectItem>
                        <SelectItem value="Béisbol">Béisbol</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="level"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nivel</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Selecciona un nivel" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Principiante">Principiante</SelectItem>
                        <SelectItem value="Intermedio">Intermedio</SelectItem>
                        <SelectItem value="Avanzado">Avanzado</SelectItem>
                        <SelectItem value="Todos los niveles">Todos los niveles</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                    control={form.control}
                    name="maxPlayers"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Máximo de Jugadores</FormLabel>
                        <FormControl><Input type="number" placeholder="10" {...field} /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Género</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger><SelectValue placeholder="Selecciona un género" /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="Mixto">Mixto</SelectItem>
                            <SelectItem value="Masculino">Masculino</SelectItem>
                            <SelectItem value="Femenino">Femenino</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
             <FormField
              control={form.control}
              name="gameDateTime"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Fecha y Hora del Juego</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP 'a las' hh:mm a")
                          ) : (
                            <span>Elige una fecha y hora</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                                date < new Date(new Date().setHours(0,0,0,0))
                            }
                            initialFocus
                        />
                        <div className="p-2 border-t border-border">
                            <Input
                                type="time"
                                onChange={e => {
                                    const newDate = new Date(field.value);
                                    const [hours, minutes] = e.target.value.split(':');
                                    newDate.setHours(parseInt(hours), parseInt(minutes));
                                    field.onChange(newDate);
                                }}
                                value={field.value ? format(field.value, 'HH:mm') : ''}
                            />
                        </div>
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ubicación (Enlace de Mapa)</FormLabel>
                  <FormControl><Input placeholder="Pega aquí el enlace de Google Maps o Waze" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="cost"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Costo por Jugador</FormLabel>
                  <FormControl><Input placeholder="Escribe 'Gratis' o un monto, ej: RD$200" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción</FormLabel>
                  <FormControl><Textarea placeholder="Define las reglas del juego, el formato (ej. 5vs5), y cualquier otro detalle importante." {...field} /></FormControl>
                  <FormDescription>
                    ¿Cuál es la onda? ¿Alguna regla especial? Usa el botón de Big Bro para mejorar tu descripción.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="button" variant="outline" onClick={handleSuggest} disabled={isSuggesting} className="w-full md:w-auto">
              {isSuggesting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              ¡Big Bro, Ayúdame!
            </Button>
            
            <div className="pt-8 border-t">
                <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
                 {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                 Crear Juego
                </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
