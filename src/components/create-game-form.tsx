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
  sport: z.string({ required_error: 'Please select a sport.' }),
  location: z.string().min(3, 'Location must be at least 3 characters.'),
  level: z.string({ required_error: 'Please select a skill level.' }),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  title: z.string().min(5, 'Title must be at least 5 characters.').max(45, 'Title must be under 45 characters.'),
  subtitle: z.string().min(10, 'Subtitle must be at least 10 characters.').max(120, 'Subtitle must be under 120 characters.'),
  hashtags: z.array(z.string()).min(1, 'At least one hashtag is required.'),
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
        title: 'Heads up!',
        description: 'Please fill in Sport, Location, Level, and Description before I can suggest something awesome.',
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
        title: "There you go!",
        description: "Some fresh ideas for your game listing.",
      });
    } catch (error) {
      console.error('Error suggesting game title:', error);
      toast({
        title: 'Whoops!',
        description: 'Something went wrong while getting suggestions. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const onSubmit = (data: FormData) => {
    console.log(data);
    toast({
      title: 'Game On!',
      description: 'Your game has been created successfully. Time to rally the team!',
    });
    form.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Game Details</CardTitle>
        <CardDescription>First, give me the scoop on your game. Then, I can help you spice it up!</CardDescription>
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
                    <FormLabel>Sport</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select a sport" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Soccer">Soccer</SelectItem>
                        <SelectItem value="Volleyball">Volleyball</SelectItem>
                        <SelectItem value="Ultimate Frisbee">Ultimate Frisbee</SelectItem>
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
                    <FormLabel>Skill Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select a skill level" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Advanced">Advanced</SelectItem>
                        <SelectItem value="All Levels">All Levels</SelectItem>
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
                  <FormLabel>Location</FormLabel>
                  <FormControl><Input placeholder="e.g., City Park, Field 2" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl><Textarea placeholder="Tell players a bit about the game..." {...field} /></FormControl>
                  <FormDescription>What's the vibe? Any special rules?</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="button" variant="outline" onClick={handleSuggest} disabled={isSuggesting} className="w-full md:w-auto">
              {isSuggesting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Big Bro, Help Me Out!
            </Button>
            
            <div className="space-y-8 pt-8 border-t">
                 <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Game Title</FormLabel>
                        <FormControl><Input placeholder="A catchy title for your game" {...field} /></FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="subtitle"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Subtitle</FormLabel>
                        <FormControl><Textarea placeholder="A short, enticing subtitle" {...field} /></FormControl>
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
                        <FormDescription>AI suggested hashtags to get more eyes on your game.</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>

            <Button type="submit" className="w-full md:w-auto">Create Game</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
