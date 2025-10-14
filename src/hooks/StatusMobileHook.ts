import { Dimensions } from "react-native";


export const useResponsive = () => { 
  const isMobile = Dimensions.get('window').width < 768;

  return { isMobile };
}