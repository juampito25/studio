'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { runPersonalizedPropertyRecommendations } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Loader2, Sparkles, Wand2, Star } from 'lucide-react';
import type { PersonalizedPropertyRecommendationsOutput } from '@/ai/flows/personalized-property-recommendations';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { ScrollArea } from './ui/scroll-area';

const amenities = ['Wifi', 'Parking', 'Kitchen', 'Pool', 'AC', 'TV'] as const;

const FormSchema = z.object({
  location: z.string().min(1, 'La ubicación es requerida.'),
  amenities: z.array(z.string()).optional(),
  propertyType: z.string().optional(),
  otherPreferences: z.string().optional(),
});

type FormValues = z.infer<typeof FormSchema>;

export function AiRecommendationTool() {
  const [isOpen, setIsOpen] = useState(false);
  const [recommendations, setRecommendations] = useState<PersonalizedPropertyRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      location: '',
      amenities: [],
      propertyType: '',
      otherPreferences: '',
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    setRecommendations(null);

    // @ts-ignore - The AI flow doesn't expect priceRange anymore
    const result = await runPersonalizedPropertyRecommendations(data);

    setIsLoading(false);

    if (result.success && result.data) {
      setRecommendations(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  };

  const handleReset = () => {
    form.reset();
    setRecommendations(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className="transition-transform hover:scale-105">
          <Sparkles className="mr-2 h-4 w-4" />
          Recomendaciones con IA
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] md:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-headline text-2xl">
            <Wand2 className="h-6 w-6 text-primary" />
            Buscador de Lugares con IA
          </DialogTitle>
          <DialogDescription>
            Describe tu aventura ideal y nuestra IA encontrará el rincón perfecto para ti.
          </DialogDescription>
        </DialogHeader>
        
        {recommendations ? (
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Aquí están tus recomendaciones personalizadas:</h3>
            <ScrollArea className="h-[50vh] pr-4">
              <div className="space-y-4">
                {recommendations.recommendedProperties.map((prop) => (
                  <div key={prop.id} className="flex gap-4 p-2 border rounded-lg">
                    <div className="relative w-24 h-24 rounded-md overflow-hidden flex-shrink-0">
                      <Image src={prop.photo} alt={prop.name} fill className="object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold">{prop.name}</h4>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">{prop.location} - <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> {prop.rating.toFixed(1)}</p>
                      <p className="text-sm mt-1 line-clamp-2">{prop.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <DialogFooter>
              <Button onClick={handleReset} variant="outline">
                Empezar de Nuevo
              </Button>
            </DialogFooter>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ubicación Deseada</FormLabel>
                      <FormControl>
                        <Input placeholder="ej., Punta del Este, Colonia, etc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              
              <FormField
                control={form.control}
                name="propertyType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Lugar</FormLabel>
                    <FormControl>
                      <Input placeholder="ej., Restaurante, Parque Nacional, Playa Oculta..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="amenities"
                render={() => (
                  <FormItem>
                    <FormLabel>Características</FormLabel>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {amenities.map((item) => (
                        <FormField
                          key={item}
                          control={form.control}
                          name="amenities"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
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
                              <FormLabel className="font-normal">{item}</FormLabel>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="otherPreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Otras Preferencias</FormLabel>
                    <FormControl>
                      <Input placeholder="ej., ideal para familias, con vista al mar, etc." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Buscando...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Obtener Recomendaciones
                    </>
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
