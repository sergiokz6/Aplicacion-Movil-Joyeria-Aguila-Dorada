// src/componentes/BarraBusquedaCategorias.jsx
// NOTA: Se agregó dinámicamente la categoría "Todos" para mantener los datos puros.
import * as React from "react";
import { View, ScrollView } from "react-native";
import { Searchbar, Chip } from "react-native-paper";
import categorias from "../datos/categorias";
import estilosGlobales from "../estilos/estilosGlobales";

// Agregamos "Todos" al principio para la UI, sin modificar el archivo original
const categoriasConTodos = ["Todos", ...categorias];

export default function BarraBusquedaCategorias({
  termino,
  onCambiarTermino,
  categoriaSeleccionada,
  onCambiarCategoria,
}) {
  return (
    <View>
      <Searchbar
        placeholder="Buscar por nombre o descripción..."
        value={termino}
        onChangeText={onCambiarTermino}
        onClearIconPress={() => onCambiarTermino("")}
        style={{ marginBottom: 12 }}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={estilosGlobales.filaChips}>
          {categoriasConTodos.map((cat) => (
            <Chip
              key={cat}
              selected={categoriaSeleccionada === cat}
              onPress={() => {
                onCambiarCategoria(cat === categoriaSeleccionada ? "Todos" : cat);
              }}
              compact
            >
              {cat}
            </Chip>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}