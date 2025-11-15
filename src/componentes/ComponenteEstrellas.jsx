// src/componentes/ComponenteEstrellas.jsx
// NOTA: Componente nuevo y reutilizable para renderizar una calificación con estrellas.
// Calcula cuántas estrellas llenas, medias y vacías mostrar según un número.

import * as React from "react";
import { View } from "react-native";
import { Icon, useTheme } from "react-native-paper";

export default function ComponenteEstrellas({ calificacion = 0, size = 16 }) {
  const tema = useTheme();
  const estrellas = [];
  const calificacionRedondeada = Math.round(calificacion * 2) / 2; // Redondea a 0.5 más cercano

  for (let i = 1; i <= 5; i++) {
    if (i <= calificacionRedondeada) {
      estrellas.push(<Icon key={i} source="star" color={tema.colors.primary} size={size} />);
    } else if (i - 0.5 === calificacionRedondeada) {
      estrellas.push(<Icon key={i} source="star-half-full" color={tema.colors.primary} size={size} />);
    } else {
      estrellas.push(<Icon key={i} source="star-outline" color={tema.colors.primary} size={size} />);
    }
  }

  return <View style={{ flexDirection: "row" }}>{estrellas}</View>;
}