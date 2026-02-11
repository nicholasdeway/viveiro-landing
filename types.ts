export interface PanelData {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface CategoryData {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface DifferentialData {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export type PlantCategory = "Frutífera" | "Ornamental" | "Nativa" | "Insumos";
export type PlantEnvironment = "Sol" | "Meia Sombra" | "Sombra" | "Todas";
export type PlantSize = "Pequeno" | "Médio" | "Grande";

export interface Plant {
  id: number;
  name: string;
  category: PlantCategory;
  environment: PlantEnvironment;
  size: PlantSize;
  description: string;
  image: string;
}