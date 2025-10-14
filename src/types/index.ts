export interface User {
  name: string;
  rating: number;
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  urgency: "high" | "medium" | "low";
  user: User;
  location: string;
  category: string;
  categoryColor: string;
  priceRange: string;
  isFeatured: boolean;
  hasMedia: boolean;
  views: number;
  interestCount: number;
  publisher: string;
  date: string;
  status: "Em Andamento" | "Concluído" | "Pendente";
  rating: string;
}


export interface ProfileData {
  fullName: string;
  about: string;
  whatsapp: string;
  cep: string;
  services: string[];
}

export interface Message {
  type: 'success' | 'error';
  text: string;
}