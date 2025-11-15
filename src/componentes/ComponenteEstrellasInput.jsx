// src/componentes/ComponenteEstrellasInput.jsx
import * as React from "react";
import { View, Pressable } from "react-native";
import { Icon, useTheme } from "react-native-paper";

/**
 * Componente para seleccionar una calificación de 1 a 5 estrellas.
 * Recibe la calificación actual y una función para actualizarla.
 */
export default function ComponenteEstrellasInput({
  calificacion = 0,
  onCalificacionChange,
  size = 32, // Hacemos las estrellas más grandes para que sean fáciles de presionar
}) {
  const tema = useTheme();
  const estrellas = [1, 2, 3, 4, 5]; // Los valores de calificación

  return (
    <View style={{ flexDirection: "row", justifyContent: "center", marginVertical: 16 }}>
      {estrellas.map((indice) => (
        <Pressable key={indice} onPress={() => onCalificacionChange(indice)}>
          <Icon
            source={indice <= calificacion ? "star" : "star-outline"}
            color={tema.colors.primary}
            size={size}
          />
        </Pressable>
      ))}
    </View>
  );
}