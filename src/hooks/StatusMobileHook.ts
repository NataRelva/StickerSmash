import { useWindowDimensions } from 'react-native';

export const useResponsive = () => {
  const { width } = useWindowDimensions();

  const isMobile = width <= 768;

  return { width, isMobile };
};
