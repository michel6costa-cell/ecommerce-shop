/**
 * PÁGINA: Checkout
 * 
 * Página de checkout com resumo do pedido e confirmação.
 * Parte da camada de apresentação (Presentation Layer).
 * 
 * IMPORTANTE: Todos os campos de informações pessoais e endereço são obrigatórios
 * antes de permitir acesso à página de pagamento.
 */

import { useState } from 'react';
import { useLocation } from 'wouter';
import { CartItem } from '@/data/mockData';
import { OrderService, UserService, AnalyticsService } from '@/services/ecommerceService';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/hooks/useCart';
import { toast } from 'sonner';
import { ArrowLeft, CheckCircle } from 'lucide-react';

interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

export default function Checkout() {
  const [, setLocation] = useLocation();
  const cart = useCart();
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [formData, setFormData] = useState<CheckoutFormData>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Validar se todos os campos obrigatórios estão preenchidos
  const isFormValid = (): boolean => {
    return (
      formData.fullName.trim() !== '' &&
      formData.email.trim() !== '' &&
      formData.phone.trim() !== '' &&
      formData.address.trim() !== '' &&
      formData.city.trim() !== '' &&
      formData.state.trim() !== '' &&
      formData.zipCode.trim() !== ''
    );
  };

  const handleContinueToPayment = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validação obrigatória
    if (!isFormValid()) {
      toast.error('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    if (cart.isEmpty) {
      toast.error('Seu carrinho está vazio');
      return;
    }

    setLoading(true);

    try {
      // Simula criação de pedido
      const user = UserService.getCurrentUser();
      const order = await OrderService.createOrder(user.id, cart.items);

      // Rastreia a compra
      AnalyticsService.trackCheckout(order.id, order.total);

      // Armazena dados do checkout no localStorage para usar na página de pagamento
      const checkoutData = {
        orderId: order.id,
        orderTotal: order.total,
        customerInfo: formData,
        items: cart.items,
        timestamp: new Date().toISOString(),
      };
      localStorage.setItem('checkoutData', JSON.stringify(checkoutData));

      // Redireciona para página de pagamento
      setLocation('/payment');
      toast.success('Informações salvas! Selecione a forma de pagamento.');
    } catch (error) {
      toast.error('Erro ao processar pedido. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-background">
        <Header
          cartItemCount={0}
          onCartClick={() => {}}
          onSearch={() => {}}
        />

        <div className="container py-20">
          <div className="max-w-md mx-auto text-center">
            <div className="mb-6">
              <CheckCircle
                size={64}
                className="mx-auto text-green-500"
              />
            </div>

            <h1 className="text-3xl font-bold text-foreground mb-4">
              Pedido Confirmado!
            </h1>

            <p className="text-muted-foreground mb-2">
              Seu pedido foi realizado com sucesso.
            </p>

            <div className="bg-secondary/50 border border-border rounded-lg p-6 mb-8">
              <p className="text-sm text-muted-foreground mb-2">Número do Pedido:</p>
              <p className="text-2xl font-bold text-foreground font-mono">
                {orderId}
              </p>
            </div>

            <p className="text-sm text-muted-foreground mb-8">
              Você receberá um email de confirmação em breve com os detalhes do seu pedido.
            </p>

            <Button
              onClick={() => setLocation('/')}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6"
            >
              Voltar para Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.isEmpty) {
    return (
      <div className="min-h-screen bg-background">
        <Header
          cartItemCount={0}
          onCartClick={() => {}}
          onSearch={() => {}}
        />

        <div className="container py-20">
          <div className="max-w-md mx-auto text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h1 className="text-2xl font-bold text-foreground mb-4">
              Carrinho Vazio
            </h1>
            <p className="text-muted-foreground mb-8">
              Você precisa adicionar produtos antes de fazer checkout.
            </p>
            <Button
              onClick={() => setLocation('/')}
              variant="outline"
            >
              Voltar para Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const cartTotal = cart.items.reduce((total, item) => total + item.price * (item.cartQuantity || 1), 0);

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemCount={cart.itemCount}
        onCartClick={() => {}}
        onSearch={() => {}}
      />

      <div className="container py-12">
        {/* Breadcrumb */}
        <button
          onClick={() => setLocation('/')}
          className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
        >
          <ArrowLeft size={18} />
          <span>Voltar</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-border rounded-lg p-8">
              <h1 className="text-3xl font-bold text-foreground mb-8">
                Checkout
              </h1>

              <form onSubmit={handleContinueToPayment} className="space-y-8">
                {/* Personal Information */}
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-4">
                    Informações Pessoais <span className="text-red-500">*</span>
                  </h2>
                  <div className="space-y-4">
                    <Input
                      type="text"
                      name="fullName"
                      placeholder="Nome Completo"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      type="tel"
                      name="phone"
                      placeholder="Telefone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                {/* Shipping Address */}
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-4">
                    Endereço de Entrega <span className="text-red-500">*</span>
                  </h2>
                  <div className="space-y-4">
                    <Input
                      type="text"
                      name="address"
                      placeholder="Rua e Número"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        type="text"
                        name="city"
                        placeholder="Cidade"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                      />
                      <Input
                        type="text"
                        name="state"
                        placeholder="Estado"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <Input
                      type="text"
                      name="zipCode"
                      placeholder="CEP"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                {/* Info Message */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    ℹ️ Todos os campos marcados com <span className="text-red-500 font-bold">*</span> são obrigatórios. Após preencher, você será direcionado para selecionar a forma de pagamento.
                  </p>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={!isFormValid() || loading}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Processando...' : 'Continuar para Pagamento'}
                </Button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-border rounded-lg p-6 sticky top-4">
              <h2 className="text-xl font-semibold text-foreground mb-6">
                Resumo do Pedido
              </h2>

              {/* Items */}
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-muted-foreground">
                        Qtd: {item.cartQuantity || 1}
                      </p>
                    </div>
                    <p className="font-semibold text-foreground">
                      R$ {(item.price * (item.cartQuantity || 1)).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-border pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="font-semibold text-foreground">
                    R$ {cartTotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Frete:</span>
                  <span className="font-semibold text-green-600">Grátis</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between">
                  <span className="font-semibold text-foreground">Total:</span>
                  <span className="text-xl font-bold text-primary">
                    R$ {cartTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="mt-6 p-4 bg-secondary/50 rounded-lg text-xs text-muted-foreground">
                <p>
                  ✓ Seus dados estão seguros
                </p>
                <p>
                  ✓ Frete grátis para todo Brasil
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
