/**
 * COMPONENTE: PaymentPix
 * 
 * Componente para pagamento via PIX com geração de QR code.
 * Recebe o valor real do carrinho como prop.
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import { translations as t } from '@/lib/translations';
import { toast } from 'sonner';

interface PaymentPixProps {
  amount: number;
}

export default function PaymentPix({ amount }: PaymentPixProps) {
  const [copied, setCopied] = useState(false);

  // Simula uma chave PIX e QR code
  const pixKey = '00020126580014br.gov.bcb.pix0136xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx52040000530398654061234.5678802BR5913SHOPFAKE6009SAO PAULO62410503***63041D3D';
  const qrCodeUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(pixKey);

  const handleCopyPixKey = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    toast.success(t.payment.pixKeyCopied);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* QR Code */}
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-bold text-foreground mb-6">
          {t.payment.pixQrCode}
        </h2>
        <div className="bg-white p-4 border-2 border-border rounded-lg mb-6">
          <img
            src={qrCodeUrl}
            alt="QR Code PIX"
            className="w-64 h-64"
          />
        </div>
        <p className="text-center text-muted-foreground mb-6 max-w-md">
          {t.payment.pixDescription}
        </p>
      </div>

      {/* PIX Key */}
      <div className="border-t border-border pt-8">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          {t.payment.pixKey}
        </h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={pixKey}
            readOnly
            className="flex-1 px-4 py-3 border border-border rounded-lg bg-secondary/50 text-sm font-mono text-foreground"
          />
          <Button
            onClick={handleCopyPixKey}
            variant="outline"
            className="px-4"
          >
            {copied ? (
              <Check size={18} />
            ) : (
              <Copy size={18} />
            )}
          </Button>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-3">Como pagar:</h3>
        <ol className="space-y-2 text-sm text-blue-800 list-decimal list-inside">
          <li>Abra seu aplicativo de banco ou carteira digital</li>
          <li>Selecione a opção PIX</li>
          <li>Escaneie o QR code acima ou copie a chave PIX</li>
          <li>Confirme o pagamento</li>
          <li>Você receberá uma confirmação instantaneamente</li>
        </ol>
      </div>

      {/* Payment Info */}
      <div className="bg-secondary/50 border border-border rounded-lg p-6">
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Valor:</span>
            <span className="font-semibold text-foreground">R$ {amount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Tipo:</span>
            <span className="font-semibold text-foreground">PIX Cópia e Cola</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Processamento:</span>
            <span className="font-semibold text-green-600">Instantâneo</span>
          </div>
        </div>
      </div>
    </div>
  );
}
