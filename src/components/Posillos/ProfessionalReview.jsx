import React, { useState, useRef } from 'react';
import { 
  Upload, 
  MessageCircle, 
  CheckCircle, 
  X, 
  Send, 
  Paperclip 
} from 'lucide-react';

// Mock data structure for design proposals
const MOCK_DESIGN_PROPOSALS = [
  {
    id: 1,
    designer: 'María González',
    title: 'Diseño Clásico',
    description: 'Propuesta con estilo minimalista y elegante',
    imageUrl: '/api/placeholder/400/300',
    status: 'pending'
  },
  {
    id: 2,
    designer: 'Carlos Reyes',
    title: 'Diseño Moderno',
    description: 'Concepto con elementos contemporáneos y audaces',
    imageUrl: '/api/placeholder/400/300',
    status: 'pending'
  }
];

const ProfessionalReview = () => {
  // [Previous state and methods remain the same]

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-6 bg-white p-4 rounded-lg shadow">
          <div className="flex justify-between items-center">
            {['Requerimientos', 'Referencias', 'Propuestas', 'Chat', 'Aprobación'].map((stage, index) => (
              <div 
                key={index} 
                className={`flex-grow text-center py-2 ${
                  ['requirements', 'references', 'proposals', 'chat', 'approval'][index] === currentStep 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-600'
                } ${index > 0 ? 'ml-2' : ''}`}
              >
                {stage}
              </div>
            ))}
          </div>
        </div>
        
        {renderStage()}
      </div>
    </div>
  );
};

export default ProfessionalReview;