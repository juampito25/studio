
'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Property } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, X } from 'lucide-react';
import { Card, CardContent } from './ui/card';

type PropertySearchFiltersProps = {
  properties: Property[];
  onFilterChange: (filteredProperties: Property[]) => void;
};

export function PropertySearchFilters({ properties, onFilterChange }: PropertySearchFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('all');
  const [type, setType] = useState('all');
  
  const locations = useMemo(() => ['all', ...Array.from(new Set(properties.map(p => p.location)))], [properties]);
  const types = useMemo(() => ['all', ...Array.from(new Set(properties.map(p => p.type)))], [properties]);
  
  const locationsSpanish = useMemo(() => {
    const spanishMap: Record<string, string> = {'all': 'Todas'};
    locations.slice(1).forEach(l => spanishMap[l] = l);
    return spanishMap;
  }, [locations]);

  const typesSpanish = useMemo(() => {
    const spanishMap: Record<string, string> = {'all': 'Todos'};
    types.slice(1).forEach(t => spanishMap[t] = t);
    return spanishMap;
  }, [types]);

  useEffect(() => {
    const filtered = properties.filter(property => {
      const searchTermMatch =
        searchTerm === '' ||
        property.name.toLowerCase().includes(searchTerm.toLowerCase());

      const locationMatch = location === 'all' || property.location === location;
      const typeMatch = type === 'all' || property.type === type;

      return searchTermMatch && locationMatch && typeMatch;
    });

    onFilterChange(filtered);
  }, [searchTerm, location, type, properties, onFilterChange]);

  const handleReset = useCallback(() => {
    setSearchTerm('');
    setLocation('all');
    setType('all');
  }, []);

  return (
    <Card className="p-4 md:p-6 bg-secondary">
      <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 items-end">
          <div className="space-y-2 lg:col-span-2">
            <label htmlFor="search" className="text-sm font-medium text-secondary-foreground">Buscar por nombre</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="ej., Casa de playa, Cabo Polonio..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="location" className="text-sm font-medium text-secondary-foreground">Ubicación</label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger id="location">
                <SelectValue placeholder="Seleccionar ubicación" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(locationsSpanish).map(([value, label]) => (
                  <SelectItem key={value} value={value} className="capitalize">{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
           <div className="space-y-2">
            <label htmlFor="type" className="text-sm font-medium text-secondary-foreground">Tipo de lugar</label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id="type">
                <SelectValue placeholder="Seleccionar tipo" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(typesSpanish).map(([value, label]) => (
                  <SelectItem key={value} value={value} className="capitalize">{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end md:col-start-4">
            <Button onClick={handleReset} variant="ghost" className="text-secondary-foreground hover:bg-secondary/80 hover:text-secondary-foreground">
              <X className="mr-2 h-4 w-4" />
              Restablecer
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
