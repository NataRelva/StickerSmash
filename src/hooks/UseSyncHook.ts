import { Problem } from '@/src/types';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { theme } from '../styles/themes';

// ====== DADOS MOCKADOS ======
const MOCK_DEMANDAS = [
  {
    id: "1",
    title: "Piso da sala precisa de assentamento urgente",
    description: "Preciso de alguém para assentar piso cerâmico na sala de 20m². Material já disponível no local.",
    videoThumbnail: "https://example.com/thumb1.jpg",
    urgency: "high" as const,
    user: {
      name: "Maria Silva",
      rating: 4.8
    },
    location: "Centro, São Paulo",
    category: "Reforma",
    categoryColor: theme.colors.warning,
    priceRange: "R$ 150 - 300",
    isFeatured: true,
    hasMedia: true,
    views: 47,
    interestCount: 3,
    publisher: "Maria Silva",
    date: "10/10/2023",
    status: "Aberto" as const,
    rating: "4.8/5"
  },
  {
    id: "2",
    title: "Instalação de armário de cozinha",
    description: "Armário flat pack precisa ser montado e instalado. Preciso de ajuda neste final de semana.",
    videoThumbnail: "https://example.com/thumb2.jpg",
    urgency: "medium" as const,
    user: {
      name: "João Santos",
      rating: 4.5
    },
    location: "Jardins, São Paulo",
    category: "Montagem",
    categoryColor: theme.colors.primary,
    priceRange: "R$ 80 - 150",
    isFeatured: false,
    hasMedia: false,
    views: 32,
    interestCount: 5,
    publisher: "João Santos",
    date: "11/10/2023",
    status: "Aberto" as const,
    rating: "4.5/5"
  },
  {
    id: "3",
    title: "Vazamento na torneira da cozinha",
    description: "Torneira está vazando constantemente. Precisa de reparo urgente para evitar desperdício de água.",
    urgency: "high" as const,
    user: {
      name: "Ana Oliveira",
      rating: 4.9
    },
    location: "Vila Madalena",
    category: "Hidráulica",
    categoryColor: theme.colors.secondary,
    priceRange: "R$ 120 - 200",
    isFeatured: false,
    hasMedia: false,
    views: 28,
    interestCount: 2,
    publisher: "Ana Oliveira",
    date: "12/10/2023",
    status: "Em Andamento" as const,
    rating: "4.9/5"
  }
];


export const useMissionSync = () => {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    loadProblems();
  }, []);

  const loadProblems = async () => {
    try {
      setIsLoading(true);
      // Simular carregamento de dados
      await new Promise(resolve => setTimeout(resolve, 1000));
      setProblems(MOCK_DEMANDAS as Problem[]);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os problemas');
    } finally {
      setIsLoading(false);
    }
  };

  const refreshProblems = async () => {
    setIsSyncing(true);
    await loadProblems();
    setIsSyncing(false);
  };

  const createProblem = async (problemData: Partial<Problem>) => {
    try {
      const newProblem: Problem = {
        id: Date.now().toString(),
        ...problemData,
        status: 'Pendente',
        views: 0,
        interestCount: 0,
        publisher: problemData.user?.name || 'Anônimo',
        date: new Date().toLocaleDateString(),
      } as Problem;

      setProblems(prev => [newProblem, ...prev]);
      return newProblem;
    } catch (error) {
      throw new Error('Erro ao criar problema');
    }
  };

  return {
    problems,
    isLoading,
    isSyncing,
    refreshProblems,
    createProblem,
  };
};