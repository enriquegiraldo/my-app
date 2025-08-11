import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { CheckIcon, XIcon } from 'lucide-react';

const ProfessionalReview = ({ review, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <Card className="w-[500px]">
        <CardHeader>
          <CardTitle>Revisión Profesional de Diseño</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center">
              <strong>Estado:</strong>
              <span className={`ml-2 px-3 py-1 rounded-full ${
                review.approved ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {review.approved ? 'Aprobado' : 'Rechazado'}
              </span>
            </div>

            <div>
              <strong>Comentarios:</strong>
              <p className="mt-2 p-3 bg-gray-100 rounded">
                {review.comments}
              </p>
            </div>

            {review.suggestedChanges && (
              <div>
                <strong>Cambios Sugeridos:</strong>
                <ul className="list-disc list-inside mt-2">
                  {review.suggestedChanges.map((change, index) => (
                    <li key={index}>{change}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex space-x-4">
              <Button 
                onClick={onClose}
                variant="outline"
                className="flex-1"
              >
                <XIcon className="mr-2" /> Cerrar
              </Button>
              <Button 
                onClick={onClose} 
                className="flex-1"
                disabled={!review.approved}
              >
                <CheckIcon className="mr-2" /> Continuar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfessionalReview;