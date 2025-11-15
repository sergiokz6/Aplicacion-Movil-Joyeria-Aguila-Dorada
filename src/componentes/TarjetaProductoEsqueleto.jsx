// src/componentes/TarjetaProductoEsqueleto.jsx
// NOTA: Nuevo componente para el "skeleton screen". Muestra una versión en gris
// de la tarjeta de producto, mejorando la percepción de velocidad de carga.

import * as React from "react";
import { View } from "react-native";
import { Surface, useTheme } from "react-native-paper";
import estilosGlobales from "../estilos/estilosGlobales";

export default function TarjetaProductoEsqueleto({ vista = "lista" }) {
  const tema = useTheme();
  const enCuadricula = vista === "cuadricula";
  const colorEsqueleto = tema.colors.surfaceVariant;

  return (
    <View style={enCuadricula ? estilosGlobales.itemCuadricula : estilosGlobales.itemLista}>
      <Surface elevation={2} style={[estilosGlobales.superficieProducto, { backgroundColor: tema.colors.surface }]}>
        <View style={[estilosGlobales.imagenProducto, { backgroundColor: colorEsqueleto }]} />
        <View style={{ padding: 12, gap: 10 }}>
          <View style={{ height: 20, width: '80%', backgroundColor: colorEsqueleto, borderRadius: 4 }} />
          <View style={{ height: 14, width: '100%', backgroundColor: colorEsqueleto, borderRadius: 4 }} />
          <View style={{ height: 14, width: '90%', backgroundColor: colorEsqueleto, borderRadius: 4 }} />
          <View style={{ height: 36, width: '50%', backgroundColor: colorEsqueleto, borderRadius: 8, marginTop: 8 }} />
        </View>
      </Surface>
    </View>
  );
}