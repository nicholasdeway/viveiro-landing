
import React from 'react';
import { PanelData, CategoryData, DifferentialData, Plant } from './types';

export const STORYTELLING_PANELS: PanelData[] = [
  {
    id: 1,
    title: "Produção e Cuidado",
    description: "Cada muda é cultivada com substratos orgânicos e acompanhamento técnico rigoroso para garantir vigor desde a raiz.",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=1920"
  },
  {
    id: 2,
    title: "Seleção de Mudas Saudáveis",
    description: "Curadoria especializada para levar até você apenas plantas com genética superior e prontas para o plantio.",
    image: "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&q=80&w=1920"
  },
  {
    id: 3,
    title: "Ornamentais e Paisagismo",
    description: "Espécies exóticas e nativas que transformam qualquer ambiente em um refúgio de paz e sofisticação.",
    image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&q=80&w=1920"
  },
  {
    id: 4,
    title: "Frutíferas para seu Quintal",
    description: "O prazer de colher frutas frescas no pé. Adaptamos as melhores variedades para pequenos e grandes espaços.",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1920"
  },
  {
    id: 5,
    title: "Orientação e Entrega",
    description: "Suporte completo desde a escolha até o primeiro plantio, com entrega segura direto em sua propriedade.",
    image: "https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?auto=format&fit=crop&q=80&w=800"
  }
];

export const CATEGORIES: CategoryData[] = [
  {
    id: 1,
    title: "Frutíferas",
    description: "Citros, mangueiras, jabuticabeiras e variedades exóticas produzindo.",
    image: "https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Ornamentais",
    description: "Palmeiras, arbustos coloridos e plantas de sombra para interiores luxuosos.",
    image: "https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Nativas e Mudas",
    description: "Espécies para reflorestamento e composição de biomas regionais.",
    image: "https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?auto=format&fit=crop&q=80&w=800"
  }
];

export const DIFFERENTIALS: DifferentialData[] = [
  {
    id: 1,
    title: "Produção Própria",
    description: "Controle total de qualidade em todas as etapas do desenvolvimento.",
    icon: "🌱"
  },
  {
    id: 2,
    title: "Qualidade Premium",
    description: "Mudas livres de pragas e doenças, prontas para prosperar.",
    icon: "✨"
  },
  {
    id: 3,
    title: "Orientação Técnica",
    description: "Nossa equipe ajuda você a escolher o local e modo de plantio ideal.",
    icon: "📋"
  },
  {
    id: 4,
    title: "Entrega em Domicílio",
    description: "Levamos suas plantas com segurança e cuidado até sua residência em toda Uberlândia.",
    icon: "🚚"
  }
];

export const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=600"
];

export const PLANTS: Plant[] = [
  {
    id: 1,
    name: "Jabuticabeira Sabará",
    category: "Frutífera",
    environment: "Sol",
    size: "Médio",
    description: "Uma das favoritas dos brasileiros, produz frutos doces direto no tronco.",
    image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Palmeira Imperial",
    category: "Ornamental",
    environment: "Sol",
    size: "Grande",
    description: "Símbolo de imponência e elegância para grandes jardins e alamedas.",
    image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Costela de Adão",
    category: "Ornamental",
    environment: "Meia Sombra",
    size: "Médio",
    description: "Tendência no design de interiores, possui folhas exuberantes e recortadas.",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "Ipê Amarelo",
    category: "Nativa",
    environment: "Sol",
    size: "Grande",
    description: "Árvore símbolo do Brasil, com floração dourada espetacular no inverno.",
    image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    name: "Limão Siciliano",
    category: "Frutífera",
    environment: "Sol",
    size: "Médio",
    description: "Produz limões aromáticos e é excelente para cultivo em vasos grandes.",
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    name: "Samambaia Americana",
    category: "Ornamental",
    environment: "Sombra",
    size: "Pequeno",
    description: "Clássica e volumosa, perfeita para pendentes em varandas e interiores.",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 7,
    name: "Pitangueira",
    category: "Frutífera",
    environment: "Sol",
    size: "Médio",
    description: "Nativa e produtiva, atrai pássaros e possui folhas muito aromáticas.",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 8,
    name: "Fícus Lirata",
    category: "Ornamental",
    environment: "Meia Sombra",
    size: "Grande",
    description: "Folhas largas em formato de lira, peça central de decoração moderna.",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 9,
    name: "Aroeira Pimenteira",
    category: "Nativa",
    environment: "Sol",
    size: "Grande",
    description: "Muito resistente, produz a famosa pimenta-rosa e é ótima para reflorestamento.",
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800"
  },
  // Insumos - Substratos
  {
    id: 10,
    name: "Terra Vegetal",
    category: "Insumos",
    environment: "Todas",
    size: "Médio",
    description: "Terra rica em matéria orgânica, ideal para enriquecer o solo de jardins e vasos.",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 11,
    name: "Substrato Pronto",
    category: "Insumos",
    environment: "Todas",
    size: "Médio",
    description: "Mix equilibrado de terra, areia e matéria orgânica, pronto para o plantio.",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 12,
    name: "Húmus de Minhoca",
    category: "Insumos",
    environment: "Todas",
    size: "Pequeno",
    description: "Adubo orgânico puro, excelente para revitalizar plantas cansadas.",
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 13,
    name: "Casca de Pinus",
    category: "Insumos",
    environment: "Todas",
    size: "Médio",
    description: "Acabamento decorativo que mantém a umidade do solo e inibe ervas daninhas.",
    image: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&q=80&w=800"
  },
  // Insumos - Adubos
  {
    id: 14,
    name: "Esterco Bovino",
    category: "Insumos",
    environment: "Todas",
    size: "Grande",
    description: "Fertilizante natural tradicional, rico em nitrogênio para crescimento vigoroso.",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 15,
    name: "NPK 10-10-10",
    category: "Insumos",
    environment: "Todas",
    size: "Pequeno",
    description: "Fertilizante químico balanceado para manutenção geral de todas as plantas.",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=800"
  },
  // Insumos - Vasos
  {
    id: 16,
    name: "Vaso de Cerâmica",
    category: "Insumos",
    environment: "Todas",
    size: "Médio",
    description: "Vaso artesanal poroso, ajuda na respiração das raízes e mantém a temperatura.",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 17,
    name: "Vaso Autoirrigável",
    category: "Insumos",
    environment: "Todas",
    size: "Pequeno",
    description: "Sistema inteligente que mantém a planta úmida por dias sem rega diária.",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 18,
    name: "Vaso de Cimento",
    category: "Insumos",
    environment: "Todas",
    size: "Grande",
    description: "Design moderno e industrial, extremamente durável para áreas externas.",
    image: "https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?auto=format&fit=crop&q=80&w=800"
  }
];