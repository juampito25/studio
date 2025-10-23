'use client';

import { useState, useEffect, useMemo } from 'react';
import type { Property } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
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
  const [priceRange, setPriceRange] = useState([0, 1000]);
  
  const locations = useMemo(() => ['all', ...Array.from(new Set(properties.map(p => p.location)))], [properties]);
  const locationsSpanish = useMemo(() => ({'all': 'Todas', ...Object.fromEntries(locations.slice(1).map(l => [l, l]))}), [locations]);


  useEffect(() => {
    const filtered = properties.filter(property => {
      const searchTermMatch =
        searchTerm === '' ||
        property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.description.toLowerCase().includes(searchTerm.toLowerCase());

      const locationMatch = location === 'all' || property.location === location;

      const priceMatch = property.price >= priceRange[0] && property.price <= priceRange[1];

      return searchTermMatch && locationMatch && priceMatch;
    });

    onFilterChange(filtered);
  }, [searchTerm, location, priceRange, properties, onFilterChange]);

  const handleReset = () => {
    setSearchTerm('');
    setLocation('all');
    setPriceRange([0, 1000]);
  };

  return (
    <Card className="p-4 md:p-6 bg-secondary">
      <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <div className="space-y-2">
            <label htmlFor="search" className="text-sm font-medium">Buscar por nombre</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="ej., Casa de playa..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="location" className="text-sm font-medium">Ubicación</label>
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
            <label className="text-sm font-medium">Rango de Precios ($/noche)</label>
            <div className="flex items-center gap-2">
              <span className="font-semibold">${priceRange[0]}</span>
              <Slider
                min={0}
                max={1000}
                step={50}
                value={priceRange}
                onValueChange={(value: number[]) => setPriceRange(value)}
              />
              <span className="font-semibold">${priceRange[1]}{priceRange[1] === 1000 ? '+' : ''}</span>
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button onClick={handleReset} variant="ghost">
              <X className="mr-2 h-4 w-4" />
              Restablecer
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
