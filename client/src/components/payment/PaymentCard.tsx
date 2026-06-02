/**
 * COMPONENTE: PaymentCard
 * 
 * Componente para pagamento via Cartão de Crédito/Débito com parcelamento.
 * Recebe o valor real do carrinho como prop.
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { translations as t } from '@/lib/translations';

interface PaymentCardProps {
  amount: number;
}

const INSTALLMENT_OPTIONS = [
  { months: 1, rate: 0 },
  { months: 2, rate: 0 },
  { months: 3, rate: 0 },
  { months: 6, rate: 1.99 },
  { months: 9, rate: 2.99 },
  { months: 12, rate: 3.99 },
];

export default function PaymentCard({ amount }: PaymentCardProps) {
  const [cardType, setCardType] = useState<'credit' | 'debit'>('credit');
  const [installments, setInstallments] = useState(1);
  const [formData, setFormData] = useState({
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvc: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formatCardNumber = (value: string) => {
    return value
      .replace(/\s/g, '')
      .replace(/(\d{4})/g, '$1 ')
      .trim();
  };

  const formatExpiryDate = (value: string) => {
    return value
      .replace(/\D/g, '')
      .slice(0, 4)
      .replace(/(\d{2})(\d{2})/, '$1/$2');
  };

  const totalAmount = amount;
  const selectedInstallment = INSTALLMENT_OPTIONS.find(
    (opt) => opt.months === installments
  );
  const monthlyAmount = totalAmount / installments;
  const totalWithInterest =
    totalAmount * (1 + (selectedInstallment?.rate || 0) / 100);

  return (
    <div className="space-y-8">
      {/* Card Type Selection */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">
          {t.payment.cardType}
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setCardType('credit')}
            className={`p-4 border-2 rounded-lg transition-all ${
              cardType === 'credit'
                ? 'border-primary bg-primary/5'
                : 'border-border'
            }`}
          >
            <div className="text-2xl mb-2">💳</div>
            <p className="font-semibold text-foreground">
              {t.payment.creditCard}
            </p>
          </button>
          <button
            onClick={() => setCardType('debit')}
            className={`p-4 border-2 rounded-lg transition-all ${
              cardType === 'debit'
                ? 'border-primary bg-primary/5'
                : 'border-border'
            }`}
          >
            <div className="text-2xl mb-2">🏦</div>
            <p className="font-semibold text-foreground">
              {t.payment.debitCard}
            </p>
          </button>
        </div>
      </div>

      {/* Card Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">
          Informações do Cartão
        </h3>

        <Input
          type="text"
          name="cardholderName"
          placeholder={t.payment.cardholderName}
          value={formData.cardholderName}
          onChange={handleInputChange}
        />

        <Input
          type="text"
          name="cardNumber"
          placeholder={t.payment.cardNumber}
          value={formatCardNumber(formData.cardNumber)}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              cardNumber: e.target.value.replace(/\s/g, ''),
            }))
          }
          maxLength={19}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            type="text"
            name="expiryDate"
            placeholder={t.payment.expiryDate}
            value={formatExpiryDate(formData.expiryDate)}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                expiryDate: e.target.value.replace(/\D/g, ''),
              }))
            }
            maxLength={5}
          />
          <Input
            type="text"
            name="cvc"
            placeholder={t.payment.securityCode}
            value={formData.cvc}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                cvc: e.target.value.replace(/\D/g, ''),
              }))
            }
            maxLength={3}
          />
        </div>
      </div>

      {/* Installments */}
      {cardType === 'credit' && (
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            {t.payment.installments}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {INSTALLMENT_OPTIONS.map((option) => (
              <button
                key={option.months}
                onClick={() => setInstallments(option.months)}
                className={`p-3 border-2 rounded-lg transition-all text-sm ${
                  installments === option.months
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="font-semibold text-foreground">
                  {option.months}x
                </div>
                <div className="text-xs text-muted-foreground">
                  R$ {(totalWithInterest / option.months).toFixed(2)}
                </div>
                {option.rate > 0 && (
                  <div className="text-xs text-orange-600">
                    +{option.rate}%
                  </div>
                )}
                {option.rate === 0 && (
                  <div className="text-xs text-green-600">
                    {t.payment.interestFree}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Payment Summary */}
      <div className="bg-secondary/50 border border-border rounded-lg p-6 space-y-3">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Valor do Produto:</span>
          <span className="font-semibold text-foreground">
            R$ {totalAmount.toFixed(2)}
          </span>
        </div>

        {cardType === 'credit' && installments > 1 && (
          <>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Taxa de Juros:</span>
              <span className="font-semibold text-orange-600">
                +{(selectedInstallment?.rate || 0).toFixed(2)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total com Juros:</span>
              <span className="font-semibold text-foreground">
                R$ {totalWithInterest.toFixed(2)}
              </span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between">
              <span className="text-muted-foreground">
                {installments}x de:
              </span>
              <span className="text-xl font-bold text-primary">
                R$ {(totalWithInterest / installments).toFixed(2)}
              </span>
            </div>
          </>
        )}

        {(cardType === 'debit' || installments === 1) && (
          <div className="border-t border-border pt-3 flex justify-between">
            <span className="text-muted-foreground">Total:</span>
            <span className="text-xl font-bold text-primary">
              R$ {totalAmount.toFixed(2)}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
        <p>
          ✓ Seus dados estão protegidos com criptografia de segurança
        </p>
        <p>
          ✓ Não armazenamos informações do cartão
        </p>
      </div>
    </div>
  );
}
