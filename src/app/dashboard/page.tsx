import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { ArrowRight, Gamepad2, Users, MessageSquare } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 animate-in fade-in-50 duration-500">
      <div className="text-left">
        <h1 className="text-4xl font-headline font-bold text-primary">Let's kick things off!</h1>
        <p className="mt-2 text-lg text-muted-foreground">Welcome to your friendly neighborhood sports hub. Ready to play?</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col transform hover:-translate-y-1 transition-transform duration-200 ease-in-out">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <Gamepad2 className="size-6 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Create a Game</CardTitle>
            </div>
            <CardDescription className="pt-2">Ready to be the host? Set up a new game and rally the team!</CardDescription>
          </CardHeader>
          <CardFooter className="mt-auto">
            <Button asChild className="w-full">
              <Link href="/dashboard/create-game">Start a Game <ArrowRight className="ml-2" /></Link>
            </Button>
          </CardFooter>
        </Card>
        <Card className="flex flex-col transform hover:-translate-y-1 transition-transform duration-200 ease-in-out">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <Users className="size-6 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Find a Game</CardTitle>
            </div>
            <CardDescription className="pt-2">Looking for some action? Browse games happening near you.</CardDescription>
          </CardHeader>
          <CardFooter className="mt-auto">
            <Button asChild className="w-full">
              <Link href="/dashboard/games">Join the Fun <ArrowRight className="ml-2" /></Link>
            </Button>
          </CardFooter>
        </Card>
        <Card className="flex flex-col transform hover:-translate-y-1 transition-transform duration-200 ease-in-out">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <MessageSquare className="size-6 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Team Chat</CardTitle>
            </div>
            <CardDescription className="pt-2">Coordinate with your team and get hyped for the match.</CardDescription>
          </CardHeader>
          <CardFooter className="mt-auto">
            <Button asChild className="w-full">
              <Link href="/dashboard/chat">Open Chat <ArrowRight className="ml-2" /></Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
