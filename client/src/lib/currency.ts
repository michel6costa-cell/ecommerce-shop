/**
 * UTILITÁRIOS DE MOEDA
 * 
 * Funções para formatação de valores em Real (R$)
 */

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatCurrencyShort(value: number): string {
  return `R$ ${value.toFixed(2).replace('.', ',')}`;
}

export function parseCurrency(value: string): number {
  return parseFloat(value.replace('R$', '').replace(/\./g, '').replace(',', '.'));
}
