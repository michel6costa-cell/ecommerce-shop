/**
 * COMPONENTE: PaymentBankSlip
 * 
 * Componente para pagamento via Boleto Bancário com código de barras.
 * Recebe o valor real do carrinho como prop.
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import { translations as t } from '@/lib/translations';
import { toast } from 'sonner';

interface PaymentBankSlipProps {
  amount: number;
}

export default function PaymentBankSlip({ amount }: PaymentBankSlipProps) {
  const [copied, setCopied] = useState(false);

  // Simula um código de barras de boleto
  const bankSlipCode = '12345.67890 12345.678901 12345.678901 1 12345678901234';
  const bankSlipNumber = '123456789012345678901234567890';
  const dueDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
    .toLocaleDateString('pt-BR');

  const handleCopyBankSlipCode = () => {
    navigator.clipboard.writeText(bankSlipCode);
    setCopied(true);
    toast.success(t.payment.bankSlipCodeCopied);
    setTimeout(() => setCopied(false), 2000);
  };

  // Gera imagem de código de barras usando API
  const barcodeUrl = `https://api.manualsystem.com.br/barcode/generate?code=${bankSlipNumber}&type=code128`;

  return (
    <div className="space-y-8">
      {/* Barcode */}
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-bold text-foreground mb-6">
          {t.payment.bankSlipCode}
        </h2>
        <div className="bg-white p-6 border-2 border-border rounded-lg mb-6 w-full max-w-md">
          <svg
            viewBox="0 0 300 100"
            className="w-full h-auto"
          >
            {/* Simula um código de barras */}
            <rect width="300" height="100" fill="white" />
            {/* Barras */}
            {[...Array(60)].map((_, i) => (
              <rect
                key={i}
                x={i * 5}
                y={10}
                width={Math.random() > 0.5 ? 3 : 2}
                height={60}
                fill="black"
              />
            ))}
            {/* Números */}
            <text
              x="150"
              y="85"
              textAnchor="middle"
              fontSize="12"
              fontFamily="monospace"
              fill="black"
            >
              {bankSlipNumber}
            </text>
          </svg>
        </div>
        <p className="text-center text-muted-foreground mb-6 max-w-md">
          {t.payment.bankSlipDescription}
        </p>
      </div>

      {/* Barcode Number */}
      <div className="border-t border-border pt-8">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Código de Barras
        </h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={bankSlipCode}
            readOnly
            className="flex-1 px-4 py-3 border border-border rounded-lg bg-secondary/50 text-sm font-mono text-foreground"
          />
          <Button
            onClick={handleCopyBankSlipCode}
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

      {/* Boleto Information */}
      <div className="bg-secondary/50 border border-border rounded-lg p-6 space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">
            Número do Boleto:
          </p>
          <p className="font-mono text-foreground font-semibold">
            {bankSlipNumber}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">
              {t.payment.bankSlipDueDate}
            </p>
            <p className="font-semibold text-foreground">{dueDate}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">
              {t.payment.bankSlipAmount}
            </p>
            <p className="font-semibold text-foreground">R$ {amount.toFixed(2)}</p>
          </div>
        </div>

        <div className="border-t border-border pt-4">
          <p className="text-sm text-muted-foreground mb-2">Banco:</p>
          <p className="font-semibold text-foreground">Banco do Brasil</p>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-3">Como pagar:</h3>
        <ol className="space-y-2 text-sm text-blue-800 list-decimal list-inside">
          <li>Copie o código de barras acima</li>
          <li>Acesse seu banco (app ou internet banking)</li>
          <li>Selecione a opção "Pagar Boleto"</li>
          <li>Cole o código de barras ou digite o número</li>
          <li>Confirme o pagamento</li>
          <li>Você receberá uma confirmação por email</li>
        </ol>
      </div>

      {/* Important Info */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 space-y-3">
        <h3 className="font-semibold text-yellow-900">⚠️ Informações Importantes:</h3>
        <ul className="space-y-2 text-sm text-yellow-800 list-disc list-inside">
          <li>O boleto vence em 3 dias úteis</li>
          <li>Após o vencimento, será cobrada multa de 2%</li>
          <li>Juros de 0,033% ao dia após o vencimento</li>
          <li>Guarde o comprovante de pagamento</li>
          <li>Confirmaremos o recebimento em até 2 dias úteis</li>
        </ul>
      </div>

      {/* Download Option */}
      <div className="border-t border-border pt-8">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            toast.info('Boleto será enviado para seu email');
          }}
        >
          📧 Enviar Boleto por Email
        </Button>
      </div>
    </div>
  );
}
