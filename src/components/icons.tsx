import Svg, { Rect, Circle, Polygon, Line } from "react-native-svg";

// Icone representando "Bauhaus: Função"
export const BauhausIcon = () => (
  <Svg width="64" height="64" viewBox="0 0 64 64">
    <Polygon points="32,4 4,60 60,60" fill="#FFD700" stroke="#000" strokeWidth="2"/>
  </Svg>
);

// Icone representando "Minimalismo: Forma"
export const MinimalismoIcon = () => (
  <Svg width="64" height="64" viewBox="0 0 64 64">
    <Rect x="16" y="16" width="32" height="32" fill="#00BFFF" stroke="#000" strokeWidth="2"/>
  </Svg>
);

// Icone representando "Pop Art: Comunicação"
export const PopArtIcon = () => (
  <Svg width="64" height="64" viewBox="0 0 64 64">
    <Circle cx="32" cy="32" r="28" fill="#FF4500" stroke="#000" strokeWidth="2"/>
    <Line x1="16" y1="32" x2="48" y2="32" stroke="#000" strokeWidth="2"/>
    <Line x1="32" y1="16" x2="32" y2="48" stroke="#000" strokeWidth="2"/>
  </Svg>
);
