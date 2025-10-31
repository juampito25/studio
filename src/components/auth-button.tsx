'use client';

import {
  useAuth,
  useUser,
  initiateEmailSignIn,
  initiateEmailSignUp,
  updateUserProfile,
} from '@/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { LogOut, Loader2, Camera, User as UserIcon } from 'lucide-react';
import { getAuth, signOut } from 'firebase/auth';
import type { User as FirebaseUser } from 'firebase/auth';

function AuthForm({ onDialogClose }: { onDialogClose: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const auth = useAuth();

  const handleSignIn = () => {
    initiateEmailSignIn(auth, email, password);
    onDialogClose();
  };

  const handleSignUp = () => {
    initiateEmailSignUp(auth, email, password, name, photoFile);
    onDialogClose();
  };

  return (
    <Tabs defaultValue="signin" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="signin">Iniciar Sesión</TabsTrigger>
        <TabsTrigger value="signup">Registrarse</TabsTrigger>
      </TabsList>
      <TabsContent value="signin">
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="email-signin">Email</Label>
            <Input
              id="email-signin"
              type="email"
              placeholder="m@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password-signin">Contraseña</Label>
            <Input
              id="password-signin"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSignIn} className="w-full">
            Iniciar Sesión
          </Button>
        </DialogFooter>
      </TabsContent>
      <TabsContent value="signup">
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name-signup">Nombre</Label>
            <Input
              id="name-signup"
              type="text"
              placeholder="Tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email-signup">Email</Label>
            <Input
              id="email-signup"
              type="email"
              placeholder="m@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password-signup">Contraseña</Label>
            <Input
              id="password-signup"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Foto de Perfil (Opcional)</Label>
            <div className="relative border-2 border-dashed border-muted rounded-lg p-4 text-center hover:border-primary transition-colors">
              <Camera className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
              <span className="text-xs text-muted-foreground">
                {photoFile ? photoFile.name : 'Arrastra una foto o haz clic'}
              </span>
              <Input
                type="file"
                accept="image/*"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) =>
                  setPhotoFile(e.target.files ? e.target.files[0] : null)
                }
              />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSignUp} className="w-full">
            Registrarse
          </Button>
        </DialogFooter>
      </TabsContent>
    </Tabs>
  );
}

function ProfileEditor({ user, onDialogClose }: { user: FirebaseUser, onDialogClose: () => void }) {
  const [name, setName] = useState(user.displayName || '');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await updateUserProfile(user, name, photoFile);
    setIsSaving(false);
    onDialogClose();
  };

  return (
    <div className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="name-edit">Nombre</Label>
        <Input
          id="name-edit"
          type="text"
          placeholder="Tu nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label>Foto de Perfil</Label>
         <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={photoFile ? URL.createObjectURL(photoFile) : user.photoURL || ''} alt={name} />
            <AvatarFallback>{name?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
          </Avatar>
          <div className="relative flex-1 border-2 border-dashed border-muted rounded-lg p-4 text-center hover:border-primary transition-colors">
            <Camera className="mx-auto h-6 w-6 text-muted-foreground mb-1" />
            <span className="text-xs text-muted-foreground">
              {photoFile ? photoFile.name : 'Cambiar foto'}
            </span>
            <Input
              type="file"
              accept="image/*"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={(e) => setPhotoFile(e.target.files ? e.target.files[0] : null)}
            />
          </div>
        </div>
      </div>
       <DialogFooter>
          <Button onClick={handleSave} className="w-full" disabled={isSaving}>
            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Guardar Cambios
          </Button>
        </DialogFooter>
    </div>
  );
}

export function AuthButton() {
  const { user, isUserLoading } = useUser();
  const [isAuthDialogOpen, setAuthDialogOpen] = useState(false);
  const [isProfileDialogOpen, setProfileDialogOpen] = useState(false);

  if (isUserLoading) {
    return <Loader2 className="animate-spin" />;
  }

  if (user) {
    return (
      <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarImage
                src={user.photoURL ?? ''}
                alt={user.displayName ?? 'User'}
              />
              <AvatarFallback>
                {user.displayName?.charAt(0).toUpperCase() ?? user.email?.charAt(0).toUpperCase() ?? 'U'}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">
                {user.displayName ?? 'Usuario'}
              </p>
              <p className="text-xs leading-none text-muted-foreground">
                {user.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setProfileDialogOpen(true)}>
            <UserIcon className="mr-2 h-4 w-4" />
            <span>Mi Perfil</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => signOut(getAuth())}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Cerrar Sesión</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      
      <Dialog open={isProfileDialogOpen} onOpenChange={setProfileDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Editar Perfil</DialogTitle>
            <DialogDescription>
              Actualiza tu nombre y foto de perfil.
            </DialogDescription>
          </DialogHeader>
          <ProfileEditor user={user} onDialogClose={() => setProfileDialogOpen(false)} />
        </DialogContent>
      </Dialog>
      </>
    );
  }

  return (
    <>
      <Button onClick={() => setAuthDialogOpen(true)}>Iniciar Sesión</Button>
      <Dialog open={isAuthDialogOpen} onOpenChange={setAuthDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Autenticación</DialogTitle>
            <DialogDescription>
              Inicia sesión o regístrate para continuar.
            </DialogDescription>
          </DialogHeader>
          <AuthForm onDialogClose={() => setAuthDialogOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
