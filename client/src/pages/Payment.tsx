/**
 * PÁGINA: Payment
 * 
 * Página de seleção de formas de pagamento com PIX, Cartão e Boleto.
 * Usa o valor real do carrinho armazenado no checkout.
 * Parte da camada de apresentação (Presentation Layer).
 */

import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { translations as t } from '@/lib/translations';
import PaymentPix from '@/components/payment/PaymentPix';
import PaymentCard from '@/components/payment/PaymentCard';
import PaymentBankSlip from '@/components/payment/PaymentBankSlip';
import { toast } from 'sonner';

type PaymentMethod = 'pix' | 'card' | 'bankslip' | null;

interface CheckoutData {
  orderId: string;
  orderTotal: number;
  customerInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
  items: any[];
  timestamp: string;
}

export default function Payment() {
  const [, setLocation] = useLocation();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(null);
  const [loading, setLoading] = useState(false);
  const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);

  // Carregar dados do checkout do localStorage
  useEffect(() => {
    const storedData = localStorage.getItem('checkoutData');
    if (storedData) {
      try {
        const data = JSON.parse(storedData);
        setCheckoutData(data);
      } catch (error) {
        console.error('Erro ao carregar dados do checkout:', error);
        toast.error('Erro ao carregar dados do pedido');
        setLocation('/checkout');
      }
    } else {
      // Se não houver dados, redireciona para checkout
      toast.error('Por favor, complete o checkout primeiro');
      setLocation('/checkout');
    }
  }, [setLocation]);

  const handlePayment = async () => {
    if (!selectedMethod) {
      toast.error('Selecione uma forma de pagamento');
      return;
    }

    setLoading(true);

    // Simula processamento de pagamento
    setTimeout(() => {
      setLoading(false);
      toast.success(t.payment.paymentSuccess);
      
      // Limpa dados do checkout
      localStorage.removeItem('checkoutData');
      
      // Redireciona para página de sucesso após 2 segundos
      setTimeout(() => {
        setLocation('/payment-success');
      }, 2000);
    }, 2000);
  };

  if (!checkoutData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemCount={0}
        onCartClick={() => {}}
        onSearch={() => {}}
      />

      <div className="container py-12">
        {/* Breadcrumb */}
        <button
          onClick={() => setLocation('/checkout')}
          className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
        >
          <ArrowLeft size={18} />
          <span>{t.checkout.back}</span>
        </button>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            {t.payment.selectPaymentMethod}
          </h1>
          <p className="text-muted-foreground mb-8">
            Pedido #{checkoutData.orderId} - Total: <span className="font-bold text-primary">R$ {checkoutData.orderTotal.toFixed(2)}</span>
          </p>

          {/* Payment Methods Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* PIX */}
            <div
              onClick={() => setSelectedMethod('pix')}
              className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${
                selectedMethod === 'pix'
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {t.payment.pix}
              </h3>
              <p className="text-sm text-muted-foreground">
                Pagamento instantâneo via PIX
              </p>
            </div>

            {/* Cartão */}
            <div
              onClick={() => setSelectedMethod('card')}
              className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${
                selectedMethod === 'card'
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {t.payment.creditDebitCard}
              </h3>
              <p className="text-sm text-muted-foreground">
                Crédito, débito ou parcelado
              </p>
            </div>

            {/* Boleto */}
            <div
              onClick={() => setSelectedMethod('bankslip')}
              className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${
                selectedMethod === 'bankslip'
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {t.payment.bankSlip}
              </h3>
              <p className="text-sm text-muted-foreground">
                Pagamento via código de barras
              </p>
            </div>
          </div>

          {/* Payment Form */}
          <div className="bg-white border border-border rounded-lg p-8 mb-8">
            {selectedMethod === 'pix' && (
              <PaymentPix amount={checkoutData.orderTotal} />
            )}
            {selectedMethod === 'card' && (
              <PaymentCard amount={checkoutData.orderTotal} />
            )}
            {selectedMethod === 'bankslip' && (
              <PaymentBankSlip amount={checkoutData.orderTotal} />
            )}

            {!selectedMethod && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">👆</div>
                <p className="text-lg text-muted-foreground">
                  Selecione uma forma de pagamento acima
                </p>
              </div>
            )}
          </div>

          {/* Customer Info */}
          <div className="bg-secondary/50 border border-border rounded-lg p-6 mb-8">
            <h3 className="font-semibold text-foreground mb-4">Informações do Pedido</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Cliente:</p>
                <p className="font-semibold text-foreground">{checkoutData.customerInfo.fullName}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Email:</p>
                <p className="font-semibold text-foreground">{checkoutData.customerInfo.email}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Endereço:</p>
                <p className="font-semibold text-foreground">
                  {checkoutData.customerInfo.address}, {checkoutData.customerInfo.city} - {checkoutData.customerInfo.state}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Total:</p>
                <p className="font-bold text-primary text-lg">R$ {checkoutData.orderTotal.toFixed(2)}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              onClick={() => setLocation('/checkout')}
              variant="outline"
              className="flex-1"
            >
              {t.checkout.back}
            </Button>
            <Button
              onClick={handlePayment}
              disabled={!selectedMethod || loading}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6"
            >
              {loading ? t.payment.paymentProcessing : t.payment.confirmPayment}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
