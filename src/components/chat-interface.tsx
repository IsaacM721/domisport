'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getModeratedMessage, getGroupChatReplySuggestion } from '@/lib/actions';
import { Wand, CornerDownLeft, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: number;
  author: 'You' | 'Alex' | 'Big Bro';
  avatar: string;
  text: string;
  isToxic?: boolean;
  originalText?: string;
}

const initialMessages: Message[] = [
  { id: 1, author: 'Alex', avatar: 'https://placehold.co/40x40.png', text: "Hey team! Ready to crush it at the game tomorrow?" },
];

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [suggestedReply, setSuggestedReply] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSuggestReply = async () => {
    if (messages.length === 0) return;
    setIsSuggesting(true);
    setSuggestedReply('');
    try {
      const lastMessage = messages[messages.length - 1];
      const chatHistory = messages.slice(-5).map(m => `${m.author}: ${m.text}`).join('\n');
      const result = await getGroupChatReplySuggestion({
        message: lastMessage.text,
        chatHistory,
        language: 'English',
      });
      setSuggestedReply(result.reply);
    } catch (error) {
       toast({
        title: 'Whoops!',
        description: 'Could not get a suggestion. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isSending) return;

    setIsSending(true);
    setSuggestedReply('');

    try {
      const moderated = await getModeratedMessage({ message: input, language: 'English' });
      
      const newMessage: Message = {
        id: Date.now(),
        author: 'You',
        avatar: 'https://placehold.co/40x40.png',
        text: moderated.moderatedMessage,
        isToxic: moderated.isToxic,
        originalText: moderated.isToxic ? input : undefined,
      };

      setMessages(prev => [...prev, newMessage]);
      setInput('');
      
      // Auto-trigger suggestion after sending a message
      setTimeout(handleSuggestReply, 500);

    } catch (error) {
      toast({
        title: 'Error',
        description: 'Could not send message. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Card className="flex flex-col h-[75vh]">
      <CardHeader>
        <CardTitle className="font-headline">Volleyball Team Chat</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow overflow-hidden">
        <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
          <div className="space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn('flex items-start gap-3', message.author === 'You' && 'flex-row-reverse')}
              >
                <Avatar>
                  <AvatarImage src={message.avatar} alt={message.author} data-ai-hint="person avatar"/>
                  <AvatarFallback>{message.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className={cn("max-w-xs md:max-w-md rounded-lg p-3", 
                    message.author === 'You' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                )}>
                  <p className="font-bold text-sm">{message.author}</p>
                  <p className="text-sm">{message.text}</p>
                   {message.isToxic && (
                    <p className="text-xs opacity-70 mt-1 italic">Original message moderated by Big Bro.</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="pt-4 border-t">
        <div className="w-full space-y-2">
           {suggestedReply && (
            <div className="flex items-center gap-2 animate-in fade-in-50">
              <span className="text-sm text-muted-foreground">Big Bro suggests:</span>
              <Button variant="outline" size="sm" onClick={() => setInput(suggestedReply)} className="bg-background">
                "{suggestedReply}"
              </Button>
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              autoComplete="off"
            />
            <Button type="button" variant="ghost" size="icon" onClick={handleSuggestReply} disabled={isSuggesting || messages.length === 0}>
              {isSuggesting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Wand className="h-5 w-5" />}
              <span className="sr-only">Suggest Reply</span>
            </Button>
            <Button type="submit" size="icon" disabled={!input.trim() || isSending}>
              {isSending ? <Loader2 className="h-5 w-5 animate-spin" /> : <CornerDownLeft className="h-5 w-5" />}
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </div>
      </CardFooter>
    </Card>
  );
}
