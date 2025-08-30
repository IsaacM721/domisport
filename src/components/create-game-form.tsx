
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
import { getGameTitleSuggestion } from '@/lib/actions';
import { Sparkles, Loader2 } from 'lucide-react';
import type { SuggestGameTitleOutput } from '@/ai/flows/suggest-game-title';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';

const formSchema = z.object({
  sport: z.string({ required_error: 'Por favor selecciona un deporte.' }),
  location: z.string().min(3, 'La ubicación debe tener al menos 3 caracteres.'),
  level: z.string({ required_error: 'Por favor selecciona un nivel.' }),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres.'),
  title: z.string().min(5, 'El título debe tener al menos 5 caracteres.').max(45, 'El título debe tener menos de 45 caracteres.'),
  subtitle: z.string().min(10, 'El subtítulo debe tener al menos 10 caracteres.').max(120, 'El subtítulo debe tener menos de 120 caracteres.'),
  hashtags: z.array(z.string()).min(1, 'Se requiere al menos un hashtag.'),
});

type FormData = z.infer<typeof formSchema>;

export function CreateGameForm() {
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sport: '',
      location: '',
      level: '',
      description: '',
      title: '',
      subtitle: '',
      hashtags: [],
    },
  });

  const handleSuggest = async () => {
    const { sport, location, level, description } = form.getValues();
    if (!sport || !location || !level || !description) {
      toast({
        title: '¡Un momento!',
        description: 'Por favor, completa Deporte, Ubicación, Nivel y Descripción para que pueda sugerirte algo increíble.',
        variant: 'destructive',
      });
      return;
    }

    setIsSuggesting(true);
    try {
      const result: SuggestGameTitleOutput = await getGameTitleSuggestion({ sport, location, level, description });
      form.setValue('title', result.title, { shouldValidate: true });
      form.setValue('subtitle', result.subtitle, { shouldValidate: true });
      form.setValue('hashtags', result.hashtags, { shouldValidate: true });
      toast({
        title: "¡Ahí lo tienes!",
        description: "Nuevas ideas para tu partido.",
      });
    } catch (error) {
      console.error('Error suggesting game title:', error);
      toast({
        title: '¡Uy!',
        description: 'Algo salió mal al obtener sugerencias. Por favor, intenta de nuevo.',
        variant: 'destructive',
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const onSubmit = (data: FormData) => {
    console.log(data);
    toast({
      title: '¡Juego Creado!',
      description: 'Tu juego ha sido creado con éxito. ¡A reunir al equipo!',
    });
    form.reset();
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
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ubicación</FormLabel>
                  <FormControl><Input placeholder="Ej: Parque Mirador, Cancha 2" {...field} /></FormControl>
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
                  <FormControl><Textarea placeholder="Cuéntale a los jugadores un poco sobre el juego..." {...field} /></FormControl>
                  <FormDescription>¿Cuál es la onda? ¿Alguna regla especial?</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="button" variant="outline" onClick={handleSuggest} disabled={isSuggesting} className="w-full md:w-auto">
              {isSuggesting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              ¡Big Bro, Ayúdame!
            </Button>
            
            <div className="space-y-8 pt-8 border-t">
                 <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Título del Juego</FormLabel>
                        <FormControl><Input placeholder="Un título llamativo para tu juego" {...field} /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="subtitle"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Subtítulo</FormLabel>
                        <FormControl><Textarea placeholder="Un subtítulo corto y atractivo" {...field} /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                <FormField
                    control={form.control}
                    name="hashtags"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Hashtags</FormLabel>
                        <FormControl>
                            <div className="flex flex-wrap gap-2">
                                {field.value.map((tag, i) => <Badge key={i} variant="secondary">{tag}</Badge>)}
                            </div>
                        </FormControl>
                        <FormDescription>Hashtags sugeridos por IA para que más gente vea tu juego.</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>

            <Button type="submit" className="w-full md:w-auto">Crear Juego</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
