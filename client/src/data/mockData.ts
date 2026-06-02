/**
 * CAMADA DE DADOS (Data Layer)
 * 
 * Esta camada é responsável por fornecer os dados da aplicação.
 * Em um projeto real, essa camada se comunicaria com uma API backend.
 * Para este MVP, usamos dados mockados em memória.
 * 
 * Arquitetura em 3 Camadas:
 * 1. Data Layer (este arquivo) - Dados brutos
 * 2. Service Layer (services.ts) - Lógica de negócio
 * 3. Presentation Layer (componentes React) - UI
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  quantity?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

export interface CartItem extends Product {
  cartQuantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: Date;
}

// Dados mockados de categorias
export const mockCategories: Category[] = [
  { id: '1', name: 'Eletrônicos', slug: 'eletronicos', icon: '📱' },
  { id: '2', name: 'Roupas', slug: 'roupas', icon: '👕' },
  { id: '3', name: 'Livros', slug: 'livros', icon: '📚' },
  { id: '4', name: 'Casa & Jardim', slug: 'casa-jardim', icon: '🏠' },
  { id: '5', name: 'Esportes', slug: 'esportes', icon: '⚽' },
  { id: '6', name: 'Beleza', slug: 'beleza', icon: '💄' },
];

// Dados mockados de produtos
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Fone de Ouvido Bluetooth Premium',
    description: 'Fone com cancelamento de ruído ativo, bateria de 30h e som cristalino',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    category: 'eletronicos',
    rating: 4.8,
    reviews: 256,
    inStock: true,
  },
  {
    id: '2',
    name: 'Smartwatch Fitness',
    description: 'Relógio inteligente com monitor cardíaco, GPS e 7 dias de bateria',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    category: 'eletronicos',
    rating: 4.6,
    reviews: 189,
    inStock: true,
  },
  {
    id: '3',
    name: 'Camiseta Premium 100% Algodão',
    description: 'Camiseta confortável, durável e com acabamento de qualidade',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
    category: 'roupas',
    rating: 4.5,
    reviews: 342,
    inStock: true,
  },
  {
    id: '4',
    name: 'Calça Jeans Slim Fit',
    description: 'Calça moderna, confortável e versátil para qualquer ocasião',
    price: 129.99,
    originalPrice: 159.99,
    image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=500&fit=croph=500https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=500&fit=cropfit=crop',
    category: 'roupas',
    rating: 4.4,
    reviews: 218,
    inStock: true,
  },
  {
    id: '5',
    name: 'Clean Code - Código Limpo',
    description: 'Guia essencial para escrever código profissional e manutenível',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&h=500&fit=crop',
    category: 'livros',
    rating: 4.9,
    reviews: 512,
    inStock: true,
  },
  {
    id: '6',
    name: 'Design Patterns - Padrões de Projeto',
    description: 'Referência completa sobre padrões de design reutilizáveis',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=500https://images.unsplash.com/photo-1507842217343-583f20270319?w=500&h=500&fit=croph=500https://images.unsplash.com/photo-1507842217343-583f20270319?w=500&h=500&fit=cropfit=crop',
    category: 'livros',
    rating: 4.7,
    reviews: 287,
    inStock: true,
  },
  {
    id: '7',
    name: 'Luminária LED Inteligente',
    description: 'Luminária com controle de cor, intensidade e compatível com assistentes',
    price: 149.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=500https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=500&h=500&fit=croph=500https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=500&h=500&fit=cropfit=crop',
    category: 'casa-jardim',
    rating: 4.7,
    reviews: 156,
    inStock: true,
  },
  {
    id: '8',
    name: 'Tapete Persa Autêntico',
    description: 'Tapete tradicional feito à mão com padrões clássicos',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=500&fit=croph=500https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=500&fit=cropfit=crop',
    category: 'casa-jardim',
    rating: 4.8,
    reviews: 94,
    inStock: false,
  },
  {
    id: '9',
    name: 'Bola de Futebol Profissional',
    description: 'Bola oficial FIFA com tecnologia de amortecimento',
    price: 159.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1574482620811-1aa16ffe3c82?w=500&h=500&fit=crop',
    category: 'esportes',
    rating: 4.6,
    reviews: 203,
    inStock: true,
  },
  {
    id: '10',
    name: 'Kit Yoga Premium',
    description: 'Tapete de yoga, blocos e cinta inclusos no kit completo',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
    category: 'esportes',
    rating: 4.5,
    reviews: 167,
    inStock: true,
  },
  {
    id: '11',
    name: 'Sérum Facial Antienvelhecimento',
    description: 'Sérum concentrado com vitamina C e ácido hialurônico',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    category: 'beleza',
    rating: 4.7,
    reviews: 421,
    inStock: true,
  },
  {
    id: '12',
    name: 'Creme Hidratante Noturno',
    description: 'Creme nutritivo para hidratação profunda durante a noite',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    category: 'beleza',
    rating: 4.6,
    reviews: 289,
    inStock: true,
  },
];

// Dados mockados de usuário (simulando login)
export const mockUser: User = {
  id: '1',
  name: 'João Silva',
  email: 'joao@example.com',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
};

// Dados mockados de pedidos
export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    userId: '1',
    items: [
      {
        ...mockProducts[0],
        cartQuantity: 1,
      },
    ],
    total: 299.99,
    status: 'delivered',
    createdAt: new Date('2024-11-15'),
  },
  {
    id: 'ORD-002',
    userId: '1',
    items: [
      {
        ...mockProducts[2],
        cartQuantity: 2,
      },
      {
        ...mockProducts[4],
        cartQuantity: 1,
      },
    ],
    total: 249.97,
    status: 'shipped',
    createdAt: new Date('2024-12-01'),
  },
];
