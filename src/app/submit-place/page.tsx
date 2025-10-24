'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, Crown, Loader2, PartyPopper, ChevronRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

const amenitiesList = ['Wifi', 'Parking', 'Kitchen', 'Pool', 'AC', 'TV', 'Pet Friendly', 'Family Friendly'] as const;

const submitPlaceSchema = z.object({
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres.'),
  location: z.string().min(3, 'La ubicación es requerida.'),
  description: z.string().min(20, 'La descripción debe tener al menos 20 caracteres.'),
  website: z.string().url('Por favor, introduce una URL válida.').optional().or(z.literal('')),
  instagram: z.string().optional(),
  photos: z.any().refine((files) => files?.length > 0, 'Se requiere al menos una foto.'),
  amenities: z.array(z.string()).optional(),
  promote: z.boolean().default(false),
});

type SubmitPlaceFormValues = z.infer<typeof submitPlaceSchema>;

export default function SubmitPlacePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<SubmitPlaceFormValues>({
    resolver: zodResolver(submitPlaceSchema),
    defaultValues: {
      name: '',
      location: '',
      description: '',
      website: '',
      instagram: '',
      photos: undefined,
      amenities: [],
      promote: false,
    },
  });

  const onSubmit = async (data: SubmitPlaceFormValues) => {
    setIsLoading(true);
    console.log(data);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsLoading(false);
    
    if (data.promote) {
      // In a real app, you would redirect to a payment gateway here.
      console.log('Redirecting to payment...');
      toast({
        title: '¡Casi listo! Completa el pago',
        description: 'Serás redirigido para completar el pago de la promoción.',
      });
    }

    setIsSubmitted(true);
    form.reset();
  };
  
  const isPromoteEnabled = form.watch('promote');


  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 md:px-6 py-12 flex flex-col items-center justify-center text-center">
        <PartyPopper className="h-16 w-16 text-accent mb-4" />
        <h1 className="font-headline text-3xl md:text-4xl font-bold">¡Gracias por tu envío!</h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          Hemos recibido la información de tu lugar. Nuestro equipo lo revisará y se pondrá en contacto si es necesario.
        </p>
        <div className="mt-8 flex gap-4">
            <Button asChild>
                <Link href="/">Volver al Inicio</Link>
            </Button>
            <Button variant="outline" onClick={() => setIsSubmitted(false)}>Enviar otro lugar</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-headline text-3xl md:text-4xl font-bold text-center">Comparte tu Lugar Único</h1>
        <p className="text-center text-muted-foreground mt-2 mb-8">
          ¿Tienes un rincón especial en Uruguay? ¡Compártelo con nuestra comunidad de viajeros!
        </p>

        <Card>
          <CardHeader>
            <CardTitle>Detalles del Lugar</CardTitle>
            <CardDescription>Completa el formulario para enviar tu lugar a revisión.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre del Lugar</FormLabel>
                      <FormControl>
                        <Input placeholder="Ej: Cabaña del Bosque, Café del Puerto..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ubicación</FormLabel>
                      <FormControl>
                        <Input placeholder="Ej: La Pedrera, Rocha" {...field} />
                      </FormControl>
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
                      <FormControl>
                        <Textarea rows={5} placeholder="Describe qué hace especial a tu lugar. ¿Qué tipo de experiencia ofrece?" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                    control={form.control}
                    name="website"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Sitio Web (Opcional)</FormLabel>
                        <FormControl>
                            <Input type="url" placeholder="https://tu-lugar.com" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="instagram"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Instagram (Opcional)</FormLabel>
                        <FormControl>
                            <Input placeholder="@tu-lugar-uruguay" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>

                <FormField
                  control={form.control}
                  name="photos"
                  render={({ field }) => (
                    <FormItem>
                        <FormLabel>Fotos</FormLabel>
                        <FormControl>
                            <div className="relative border-2 border-dashed border-muted rounded-lg p-6 text-center hover:border-primary transition-colors">
                                <Upload className="mx-auto h-10 w-10 text-muted-foreground mb-2" />
                                <span className="text-sm text-muted-foreground">Arrastra y suelta o haz clic para seleccionar</span>
                                <Input type="file" multiple className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={(e) => field.onChange(e.target.files)} />
                            </div>
                        </FormControl>
                         {field.value && field.value.length > 0 && <FormDescription>{field.value.length} archivo(s) seleccionado(s).</FormDescription>}
                        <FormMessage />
                    </FormItem>
                  )}
                />

                 <FormField
                    control={form.control}
                    name="amenities"
                    render={() => (
                    <FormItem>
                        <FormLabel>Servicios y Características</FormLabel>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {amenitiesList.map((item) => (
                            <FormField
                            key={item}
                            control={form.control}
                            name="amenities"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                                <FormControl>
                                    <Checkbox
                                    checked={field.value?.includes(item)}
                                    onCheckedChange={(checked) => {
                                        return checked
                                        ? field.onChange([...(field.value || []), item])
                                        : field.onChange(field.value?.filter((value) => value !== item));
                                    }}
                                    />
                                </FormControl>
                                <FormLabel className="font-normal text-sm">{item}</FormLabel>
                                </FormItem>
                            )}
                            />
                        ))}
                        </div>
                    </FormItem>
                    )}
                />

                <Collapsible open={isPromoteEnabled} asChild>
                  <div className='space-y-4'>
                    <FormField
                      control={form.control}
                      name="promote"
                      render={({ field }) => (
                        <FormItem>
                          <Alert className="bg-accent/10 border-accent/50">
                             <CollapsibleTrigger asChild>
                               <div className='flex items-center justify-between cursor-pointer'>
                                  <div className='flex items-start gap-4'>
                                    <Crown className="h-5 w-5 text-accent" />
                                    <div>
                                      <AlertTitle className="font-bold text-accent">¡Promociona tu Lugar!</AlertTitle>
                                      <AlertDescription>
                                        <p className="text-foreground/80">Destaca tu propiedad en la página de inicio y en los resultados de búsqueda para llegar a más viajeros.</p>
                                      </AlertDescription>
                                    </div>
                                  </div>
                                  <div className='flex items-center gap-4'>
                                     <Switch
                                      checked={field.value}
                                      onCheckedChange={field.onChange}
                                     />
                                     <ChevronRight className={cn("transition-transform", isPromoteEnabled && "rotate-90")}/>
                                  </div>
                               </div>
                             </CollapsibleTrigger>
                          </Alert>
                        </FormItem>
                      )}
                    />
                    <CollapsibleContent>
                       <Card className="border-accent/50">
                          <CardHeader>
                            <CardTitle className="text-lg">💸 Precios y Paquetes de Promoción</CardTitle>
                            <CardDescription>Valores orientativos en pesos uruguayos.</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-6 text-sm">
                              <div>
                                  <h4 className="font-semibold mb-2">Por Publicación Individual</h4>
                                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                      <li><span className="font-medium text-foreground">Post básico (imagen + texto):</span> $300 a $600</li>
                                      <li><span className="font-medium text-foreground">Post con diseño personalizado y difusión en redes:</span> $800 a $1.500</li>
                                      <li><span className="font-medium text-foreground">Post con video o galería:</span> $1.500 a $2.500</li>
                                  </ul>
                              </div>
                               <div>
                                  <h4 className="font-semibold mb-2">Por Mensualidad (Paquete de Visibilidad)</h4>
                                   <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                      <li><span className="font-medium text-foreground">1 a 5 posteos mensuales:</span> $3.000 a $5.000</li>
                                      <li><span className="font-medium text-foreground">5 a 10 posteos mensuales + redes + ficha web:</span> $5.000 a $8.000</li>
                                      <li><span className="font-medium text-foreground">Paquete premium con diseño, difusión y estadísticas:</span> $8.000 a $12.000</li>
                                  </ul>
                              </div>
                          </CardContent>
                       </Card>
                    </CollapsibleContent>
                  </div>
                </Collapsible>


                <div className="text-right">
                  <Button type="submit" size="lg" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      'Enviar para Revisión'
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
