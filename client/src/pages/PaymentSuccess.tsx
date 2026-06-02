/**
 * PÁGINA: PaymentSuccess
 * 
 * Página de confirmação de pagamento realizado com sucesso.
 */

import { useLocation } from 'wouter';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { translations as t } from '@/lib/translations';

export default function PaymentSuccess() {
  const [, setLocation] = useLocation();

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
              size={80}
              className="mx-auto text-green-500"
            />
          </div>

          <h1 className="text-3xl font-bold text-foreground mb-4">
            {t.payment.paymentSuccess}
          </h1>

          <p className="text-muted-foreground mb-2">
            {t.payment.paymentSuccessMessage}
          </p>

          <div className="bg-secondary/50 border border-border rounded-lg p-6 mb-8 mt-8">
            <p className="text-sm text-muted-foreground mb-2">Número do Pedido:</p>
            <p className="text-2xl font-bold text-foreground font-mono">
              ORD-{Date.now()}
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8 text-left">
            <h3 className="font-semibold text-blue-900 mb-3">Próximos Passos:</h3>
            <ul className="space-y-2 text-sm text-blue-800 list-disc list-inside">
              <li>Você receberá um email de confirmação</li>
              <li>Seu pedido será preparado para envio</li>
              <li>Você receberá um código de rastreamento</li>
              <li>Entrega estimada em 5-7 dias úteis</li>
            </ul>
          </div>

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
