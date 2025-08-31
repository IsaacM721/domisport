import { CreateGameForm } from '@/components/create-game-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock } from 'lucide-react';
import Link from 'next/link';


// Mock function to check if user is authenticated
const isAuthenticated = false;

export default function CreateGamePage() {

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center h-full -mt-16">
        <Card className="w-full max-w-md text-center">
            <CardHeader>
              <CardTitle className="font-headline flex items-center justify-center gap-2">
                <Lock className="size-6 text-primary" />
                Acceso Requerido
              </CardTitle>
              <CardDescription>Debes iniciar sesión para poder crear un juego.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/login">Iniciar Sesión o Registrarse</Link>
              </Button>
            </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="animate-in fade-in-50 duration-500">
      <CreateGameForm />
    </div>
  );
}
