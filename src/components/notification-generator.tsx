'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getPushNotification } from '@/lib/actions';
import { Bell, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from './ui/separator';

const formSchema = z.object({
  gameName: z.string().min(3, 'Game name is required.'),
  sport: z.string({ required_error: 'Please select a sport.' }),
  location: z.string().min(3, 'Location is required.'),
  time: z.string().min(3, 'Time is required.'),
  spotsAvailable: z.coerce.number().min(1, 'There must be at least one spot available.'),
});

type FormData = z.infer<typeof formSchema>;

export function NotificationGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [notification, setNotification] = useState('');
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      gameName: 'Sunset Soccer Showdown',
      sport: 'Soccer',
      location: 'City Park',
      time: '7 PM Today',
      spotsAvailable: 3,
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsGenerating(true);
    setNotification('');
    try {
      const result = await getPushNotification(data);
      setNotification(result.notificationCopy);
    } catch (error) {
      console.error('Error generating notification:', error);
      toast({
        title: 'Uh oh!',
        description: 'Something went wrong. Could not generate notification.',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Notification Details</CardTitle>
          <CardDescription>Fill in the game info, and I'll whip up some exciting copy to get players on the field.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="gameName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Game Name</FormLabel>
                    <FormControl><Input placeholder="e.g., Sunset Soccer Showdown" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl><Input placeholder="e.g., City Park" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Time</FormLabel>
                    <FormControl><Input placeholder="e.g., 7 PM Today" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="spotsAvailable"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Spots Available</FormLabel>
                    <FormControl><Input type="number" placeholder="e.g., 3" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isGenerating} className="w-full">
                {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bell className="mr-2 h-4 w-4" />}
                Generate Notification
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <div className="flex flex-col gap-4">
        <h3 className="font-headline text-xl font-semibold">Generated Preview</h3>
        <Card className="min-h-[200px] flex items-center justify-center bg-muted/50">
          <CardContent className="p-6 text-center">
            {isGenerating ? (
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-muted-foreground" />
            ) : notification ? (
              <div className="w-full max-w-sm mx-auto bg-background rounded-xl shadow-lg p-4 space-y-2">
                <div className="flex items-center gap-2">
                    <div className="bg-primary rounded-full p-1">
                        <Bell className="size-4 text-primary-foreground" />
                    </div>
                    <p className="font-bold text-sm">DomiSport</p>
                    <p className="text-xs text-muted-foreground ml-auto">now</p>
                </div>
                <Separator />
                <p className="text-sm text-left">{notification}</p>
              </div>
            ) : (
              <p className="text-muted-foreground">Your generated notification will appear here.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
