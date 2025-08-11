import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  CreditCard, 
  Truck, 
  MapPin, 
  User, 
  Phone, 
  Mail, 
  CheckCircle2,
  AlertTriangle,
  Gift
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Stepper, 
  Step, 
  StepLabel, 
  StepContent 
} from '@/components/ui/stepper';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';

// Enhanced Shipping Options
const SHIPPING_OPTIONS = [
  { 
    id: 'standard', 
    name: 'Envío Estándar', 
    price: 5000, 
    time: '5-7 días hábiles',
    icon: <Truck className="text-blue-500" />
  },
  { 
    id: 'express', 
    name: 'Envío Express', 
    price: 10000, 
    time: '2-3 días hábiles',
    icon: <Truck className="text-green-500" />
  },
  { 
    id: 'priority', 
    name: 'Envío Priority', 
    price: 15000, 
    time: '1-2 días hábiles',
    icon: <Truck className="text-red-500" />
  }
];

// Enhanced Payment Methods
const PAYMENT_METHODS = [
  { 
    id: 'credit', 
    name: 'Tarjeta de Crédito', 
    icon: <CreditCard className="text-blue-600" /> 
  },
  { 
    id: 'debit', 
    name: 'Tarjeta de Débito', 
    icon: <CreditCard className="text-green-600" /> 
  },
  { 
    id: 'transfer', 
    name: 'Transferencia Bancaria', 
    icon: <CheckCircle2 className="text-purple-600" /> 
  }
];

// Gift Options
const GIFT_OPTIONS = [
  { id: 'none', name: 'No es un regalo' },
  { id: 'gift', name: 'Es un regalo' }
];

const Checkout = ({ designDetails, customizationOptions }) => {
  // Form State Management
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    
    // Shipping Details
    address: '',
    city: '',
    postalCode: '',
    specialInstructions: '',
    
    // Order Details
    shippingOption: '',
    paymentMethod: '',
    
    // Gift Options
    giftOption: 'none',
    giftMessage: '',
    
    // Additional Features
    newsletterSubscription: false,
  });

  // Pricing Calculation with Enhanced Logic
  const [orderSummary, setOrderSummary] = useState({
    basePrice: 15000,
    designPrice: 5000,
    shippingPrice: 0,
    totalPrice: 0,
    discounts: 0
  });

  // Form Validation States
  const [validationErrors, setValidationErrors] = useState({});

  // Dynamic Pricing Logic
  useEffect(() => {
    const calculatePricing = () => {
      if (!formData.shippingOption) return;

      const selectedShipping = SHIPPING_OPTIONS.find(
        option => option.id === formData.shippingOption
      );
      
      // Apply potential discounts
      const discounts = formData.newsletterSubscription ? 3000 : 0;
      
      setOrderSummary(prev => {
        const baseTotal = prev.basePrice + prev.designPrice + selectedShipping.price;
        return {
          ...prev,
          shippingPrice: selectedShipping.price,
          discounts,
          totalPrice: Math.max(0, baseTotal - discounts)
        };
      });
    };

    calculatePricing();
  }, [formData.shippingOption, formData.newsletterSubscription]);

  // Enhanced Validation with More Detailed Checks
  const validateStep = useCallback((step) => {
    const errors = {};

    switch(step) {
      case 0: // Personal Information
        if (!formData.firstName.trim()) 
          errors.firstName = 'Nombre es requerido';
        if (!formData.lastName.trim()) 
          errors.lastName = 'Apellido es requerido';
        if (!formData.email.trim()) 
          errors.email = 'Correo electrónico es requerido';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) 
          errors.email = 'Correo electrónico inválido';
        if (!formData.phone.trim()) 
          errors.phone = 'Teléfono es requerido';
        else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) 
          errors.phone = 'Número de teléfono inválido';
        break;

      case 1: // Shipping Details
        if (!formData.address.trim()) 
          errors.address = 'Dirección es requerida';
        if (!formData.city.trim()) 
          errors.city = 'Ciudad es requerida';
        if (!formData.postalCode.trim()) 
          errors.postalCode = 'Código postal es requerido';
        break;

      case 2: // Shipping Option
        if (!formData.shippingOption) 
          errors.shippingOption = 'Seleccione una opción de envío';
        break;

      case 3: // Payment Method
        if (!formData.paymentMethod) 
          errors.paymentMethod = 'Seleccione un método de pago';
        break;
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData]);

  // Navigation and Form Handling Methods
  const handleNextStep = () => {
    if (validateStep(activeStep)) {
      setActiveStep(prev => Math.min(prev + 1, 4));
    }
  };

  const handlePreviousStep = () => {
    setActiveStep(prev => Math.max(prev - 1, 0));
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Enhanced Order Confirmation
  const handleOrderConfirmation = async () => {
    try {
      // Simulate order submission with more comprehensive data
      const orderId = `SUB-${Date.now()}`;
      const orderPayload = {
        orderId,
        personalInfo: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone
        },
        shippingDetails: {
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          specialInstructions: formData.specialInstructions
        },
        orderDetails: {
          shippingOption: formData.shippingOption,
          paymentMethod: formData.paymentMethod,
          giftOption: formData.giftOption,
          giftMessage: formData.giftMessage
        },
        pricing: orderSummary,
        design: designDetails,
        newsletterSubscription: formData.newsletterSubscription
      };

      // In a real application, this would be an API call
      console.log('Orden generada:', orderPayload);

      // Show success modal or redirect
      alert(`Orden generada exitosamente. Número de orden: ${orderId}`);
    } catch (error) {
      console.error('Error al generar la orden:', error);
      alert('Hubo un problema al procesar su orden. Por favor, intente nuevamente.');
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Finalizar Pedido de Pocillo Personalizado</CardTitle>
        </CardHeader>
        <CardContent>
          <Stepper activeStep={activeStep}>
            {/* Previous step components remain largely the same */}
            
            {/* New Final Step with More Comprehensive Review */}
            <Step>
              <StepLabel icon={<CheckCircle2 />}>Confirmación</StepLabel>
              <StepContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Order Summary with Enhanced Details */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Resumen de Pedido</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Pocillo Base</span>
                          <span>${orderSummary.basePrice.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Diseño Personalizado</span>
                          <span>${orderSummary.designPrice.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Envío ({formData.shippingOption})</span>
                          <span>${orderSummary.shippingPrice.toLocaleString()}</span>
                        </div>
                        {orderSummary.discounts > 0 && (
                          <div className="flex justify-between text-green-600">
                            <span>Descuento</span>
                            <span>-${orderSummary.discounts.toLocaleString()}</span>
                          </div>
                        )}
                        <Separator />
                        <div className="flex justify-between font-bold">
                          <span>Total</span>
                          <span>${orderSummary.totalPrice.toLocaleString()}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Detailed Contact and Order Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Detalles Finales</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h3 className="font-semibold">Información de Contacto</h3>
                        <p>{formData.firstName} {formData.lastName}</p>
                        <p>{formData.email}</p>
                        <p>{formData.phone}</p>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold">Dirección de Envío</h3>
                        <p>{formData.address}</p>
                        <p>{formData.city}, {formData.postalCode}</p>
                      </div>
                      
                      {formData.giftOption === 'gift' && (
                        <div className="border-t pt-2">
                          <h3 className="font-semibold flex items-center">
                            <Gift className="mr-2 text-purple-500" /> Opción de Regalo
                          </h3>
                          <p>{formData.giftMessage}</p>
                        </div>
                      )}
                      
                      <div className="flex justify-between items-center border-t pt-2">
                        <span>Suscripción a Boletín</span>
                        {formData.newsletterSubscription ? (
                          <CheckCircle2 className="text-green-500" />
                        ) : (
                          <AlertTriangle className="text-gray-500" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="flex justify-between mt-4">
                  <Button variant="outline" onClick={handlePreviousStep}>Anterior</Button>
                  <Button onClick={handleOrderConfirmation}>Confirmar Pedido</Button>
                </div>
              </StepContent>
            </Step>
          </Stepper>
        </CardContent>
      </Card>
    </div>
  );
};

export default Checkout;