/**
 * ARQUIVO DE TRADUÇÕES
 * 
 * Centraliza todas as traduções da aplicação para português.
 * Facilita manutenção e futuras implementações de i18n.
 */

export const translations = {
  // Header
  header: {
    searchPlaceholder: 'Buscar produtos...',
    categories: {
      eletronicos: 'Eletrônicos',
      roupas: 'Roupas',
      livros: 'Livros',
      casaJardim: 'Casa & Jardim',
      esportes: 'Esportes',
      beleza: 'Beleza',
    },
  },

  // Home
  home: {
    specialOffers: 'OFERTAS ESPECIAIS',
    welcome: 'Bem-vindo à ShopHub',
    welcomeDescription: 'Descubra uma seleção curada de produtos de qualidade com os melhores preços do mercado.',
    explorProducts: 'Explorar Produtos',
    featuredProducts: 'Produtos em Destaque',
    productsAvailable: 'produtos disponíveis',
    noProductsFound: 'Nenhum produto encontrado',
    tryAdjustFilters: 'Tente ajustar seus filtros ou termos de busca',
    clearFilters: 'Limpar Filtros',
    sortBy: 'Ordenar por',
    newest: 'Mais Recentes',
    lowestPrice: 'Menor Preço',
    highestPrice: 'Maior Preço',
    bestRating: 'Melhor Avaliação',
  },

  // Product Card
  productCard: {
    outOfStock: 'Fora de Estoque',
    addToCart: 'Adicionar',
    unavailable: 'Indisponível',
  },

  // Cart
  cart: {
    yourCart: 'Seu Carrinho',
    emptyCart: 'Seu carrinho está vazio',
    continueShopping: 'Continuar Comprando',
    total: 'Total:',
    goToCheckout: 'Ir para Checkout',
    quantity: 'Qtd:',
  },

  // Checkout
  checkout: {
    checkout: 'Checkout',
    personalInfo: 'Informações Pessoais',
    fullName: 'Nome Completo',
    email: 'Email',
    phone: 'Telefone',
    shippingAddress: 'Endereço de Entrega',
    streetAndNumber: 'Rua e Número',
    city: 'Cidade',
    state: 'Estado',
    zipCode: 'CEP',
    paymentInfo: 'Informações de Pagamento',
    cardNumber: 'Número do Cartão',
    expiry: 'MM/AA',
    cvc: 'CVC',
    confirmOrder: 'Confirmar Pedido',
    processing: 'Processando...',
    orderConfirmed: 'Pedido Confirmado!',
    orderPlaced: 'Seu pedido foi realizado com sucesso.',
    orderNumber: 'Número do Pedido:',
    confirmationEmail: 'Você receberá um email de confirmação em breve com os detalhes do seu pedido.',
    backToHome: 'Voltar para Home',
    emptyCartCheckout: 'Carrinho Vazio',
    addProductsBeforeCheckout: 'Você precisa adicionar produtos antes de fazer checkout.',
    orderSummary: 'Resumo do Pedido',
    subtotal: 'Subtotal:',
    shipping: 'Frete:',
    free: 'Grátis',
    back: 'Voltar',
    fillRequiredFields: 'Por favor, preencha todos os campos obrigatórios',
    errorProcessingOrder: 'Erro ao processar pedido. Tente novamente.',
  },

  // Category
  category: {
    filters: 'Filtros',
    price: 'Preço:',
    minimumRating: 'Avaliação Mínima',
    all: 'Todas',
    productNotFound: 'Categoria não encontrada',
  },

  // Payment Methods
  payment: {
    selectPaymentMethod: 'Selecionar Forma de Pagamento',
    paymentMethods: 'Formas de Pagamento',
    pix: 'PIX',
    creditDebitCard: 'Cartão de Crédito/Débito',
    bankSlip: 'Boleto Bancário',
    
    // PIX
    pixQrCode: 'QR Code PIX',
    pixDescription: 'Escaneie o código QR com seu aplicativo de banco para realizar o pagamento',
    copyPixKey: 'Copiar Chave PIX',
    pixKeyCopied: 'Chave PIX copiada!',
    pixKey: 'Chave PIX:',
    
    // Card
    cardType: 'Tipo de Cartão',
    creditCard: 'Cartão de Crédito',
    debitCard: 'Cartão de Débito',
    cardholderName: 'Nome do Titular',
    cardNumber: 'Número do Cartão',
    expiryDate: 'Data de Vencimento',
    securityCode: 'Código de Segurança',
    installments: 'Parcelamento',
    installmentOption: 'parcelas de',
    interestFree: 'sem juros',
    
    // Bank Slip
    bankSlipCode: 'Código de Barras do Boleto',
    bankSlipDescription: 'Copie o código de barras ou escaneie para pagar em seu banco',
    copyBankSlipCode: 'Copiar Código de Barras',
    bankSlipCodeCopied: 'Código de barras copiado!',
    bankSlipDueDate: 'Data de Vencimento:',
    bankSlipAmount: 'Valor:',
    
    // Common
    confirmPayment: 'Confirmar Pagamento',
    paymentProcessing: 'Processando pagamento...',
    paymentSuccess: 'Pagamento Realizado com Sucesso!',
    paymentSuccessMessage: 'Seu pagamento foi processado com sucesso. Você receberá um email de confirmação.',
    paymentFailed: 'Erro no Pagamento',
    paymentFailedMessage: 'Ocorreu um erro ao processar seu pagamento. Tente novamente.',
    tryAgain: 'Tentar Novamente',
  },

  // Footer
  footer: {
    categories: 'Categorias',
    support: 'Suporte',
    legal: 'Legal',
    contact: 'Contato',
    faq: 'FAQ',
    returns: 'Devoluções',
    privacy: 'Privacidade',
    terms: 'Termos',
    cookies: 'Cookies',
    copyright: 'Todos os direitos reservados.',
  },

  // Messages
  messages: {
    productAddedToCart: 'adicionado ao carrinho!',
    productOutOfStock: 'Produto fora de estoque',
    searchResults: 'produtos encontrados',
    error: 'Erro',
    success: 'Sucesso',
    warning: 'Aviso',
    info: 'Informação',
  },

  // Breadcrumb
  breadcrumb: {
    home: 'Home',
  },
};
