import * as React from "react";
import { View, FlatList } from "react-native";
import { Text, ActivityIndicator, useTheme } from "react-native-paper";
import Encabezado from "../componentes/Encabezado";
import TarjetaProducto from "../componentes/TarjetaProducto";
import { useAppContext } from "../contexto/AppContext";
import estilosGlobales from "../estilos/estilosGlobales";

export default function PantallaFavoritos() {
  const { productos, cargando, esFavorito } = useAppContext();
  const tema = useTheme();

  const productosFavoritos = React.useMemo(
    () => productos.filter((p) => esFavorito(p.id)),
    [productos, esFavorito]
  );

  if (cargando) {
    return (
      <View style={{ flex: 1 }}>
        <Encabezado
          titulo="Joyería Águila Dorada 🦅⚜️"
          subtitulo="Favoritos"
          mostrarBotonAtras
        />
        <View
          style={[
            estilosGlobales.contenedorCentrado,
            { flex: 1, backgroundColor: tema.colors.background },
          ]}
        >
          <ActivityIndicator size="large" color={tema.colors.primary} />
          <Text style={{ marginTop: 12 }}>Cargando favoritos...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Encabezado
        titulo="Joyería Águila Dorada 🦅⚜️"
        subtitulo="Favoritos"
        mostrarBotonAtras
      />

      <FlatList
        data={productosFavoritos}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <TarjetaProducto producto={item} vista="cuadricula" />
        )}
        contentContainerStyle={{
          paddingHorizontal: 6,
          paddingVertical: 12,
          paddingBottom: 120,
        }}
        ListEmptyComponent={
          <View
            style={[
              estilosGlobales.contenedorCentrado,
              { minHeight: 400, paddingHorizontal: 16 },
            ]}
          >
            <Text variant="titleMedium" style={{ textAlign: "center" }}>
              Aún no tienes productos favoritos.
            </Text>
            <Text
              variant="bodyMedium"
              style={{ marginTop: 8, textAlign: "center" }}
            >
              Toca el ícono de corazón en un producto para guardarlo aquí.
            </Text>
          </View>
        }
      />
    </View>
  );
}
