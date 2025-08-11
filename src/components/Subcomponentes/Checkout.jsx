import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { ShoppingCartIcon, CreditCardIcon, UserIcon, MailIcon } from 'lucide-react';

const Checkout = ({ orders, setOrders }) => {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  const calculateTotal = () => {
    return orders.reduce((total, order) => total + order.price, 0).toFixed(2);
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const newOrder = {
      id: Date.now(),
      customerName,
      email,
      address,
      items: orders,
      total: calculateTotal(),
      status: 'Pendiente'
    };

    setOrders(prevOrders => [...prevOrders, newOrder]);
    // Reset form
    setCustomerName('');
    setEmail('');
    setAddress('');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <ShoppingCartIcon className="mr-2" /> Finalizar Pedido
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmitOrder} className="space-y-4">
          <div className="relative">
            <UserIcon className="absolute left-3 top-3 text-gray-400" />
            <Input
              placeholder="Nombre Completo"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="pl-10"
              required
            />
          </div>
          <div className="relative">
            <MailIcon className="absolute left-3 top-3 text-gray-400" />
            <Input
              type="email"
              placeholder="Correo Electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10"
              required
            />
          </div>
          <div className="relative">
            <CreditCardIcon className="absolute left-3 top-3 text-gray-400" />
            <Input
              placeholder="Dirección de Envío"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="pl-10"
              required
            />
          </div>

          <div>
            <h3 className="font-bold mb-2">Resumen del Pedido</h3>
            {orders.map((order, index) => (
              <div key={index} className="flex justify-between border-b py-2">
                <span>{order.design} - {order.size}</span>
                <span>${order.price.toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between font-bold mt-2">
              <span>Total:</span>
              <span>${calculateTotal()}</span>
            </div>
          </div>

          <Button type="submit" className="w-full">
            Confirmar Pedido
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default Checkout;