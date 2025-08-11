import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/tabs';
import { Badge } from '../../components/ui/Badge';
import { ShirtIcon, PrinterIcon, PaletteIcon } from 'lucide-react';

const PRINTING_TECHNIQUES = [
  {
    name: 'Serigrafía',
    description: 'Ideal para diseños simples y colores planos',
    priceRange: '$8 - $15',
    complexity: 'Baja'
  },
  {
    name: 'Sublimación',
    description: 'Perfecta para diseños fotográficos y full print',
    priceRange: '$15 - $30',
    complexity: 'Media'
  },
  {
    name: 'Bordado',
    description: 'Para diseños elegantes y duraderos',
    priceRange: '$20 - $40',
    complexity: 'Alta'
  }
];

const SHIRT_TYPES = [
  {
    name: 'Básica',
    material: 'Algodón',
    price: '$10',
    icon: <ShirtIcon />
  },
  {
    name: 'Premium',
    material: 'Algodón Peinado',
    price: '$15',
    icon: <ShirtIcon />
  },
  {
    name: 'Técnica',
    material: 'Dry Fit',
    price: '$18',
    icon: <ShirtIcon />
  }
];

const PriceList = () => {
  return (
    <div className="price-list-container space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <PrinterIcon className="mr-2" /> Técnicas de Impresión
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Técnica</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Rango de Precio</TableHead>
                <TableHead>Complejidad</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PRINTING_TECHNIQUES.map((technique, index) => (
                <TableRow key={index}>
                  <TableCell>{technique.name}</TableCell>
                  <TableCell>{technique.description}</TableCell>
                  <TableCell>{technique.priceRange}</TableCell>
                  <TableCell>
                    <Badge variant={technique.complexity === 'Baja' ? 'secondary' : 
                                    technique.complexity === 'Media' ? 'outline' : 'destructive'}>
                      {technique.complexity}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <PaletteIcon className="mr-2" /> Tipos de Camisetas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tipo</TableHead>
                <TableHead>Material</TableHead>
                <TableHead>Precio</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SHIRT_TYPES.map((shirt, index) => (
                <TableRow key={index}>
                  <TableCell className="flex items-center">
                    {shirt.icon} {shirt.name}
                  </TableCell>
                  <TableCell>{shirt.material}</TableCell>
                  <TableCell>{shirt.price}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default PriceList;