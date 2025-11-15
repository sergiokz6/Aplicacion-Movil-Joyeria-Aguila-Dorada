// src/pantallas/PantallaBuscar.jsx

import * as React from "react";
import { View, ScrollView } from "react-native";
import { List, Avatar, Text } from "react-native-paper";
import Encabezado from "../componentes/Encabezado";
import BarraBusquedaCategorias from "../componentes/BarraBusquedaCategorias";
import { useAppContext } from "../contexto/AppContext";
import estilosGlobales from "../estilos/estilosGlobales";

export default function PantallaBuscar({ abrirDrawer }) {
  const {
    terminoBusqueda,
    setTerminoBusqueda,
    categoriaSeleccionada,
    setCategoriaSeleccionada,
    productosFiltrados,
    setProductoDetalle,
  } = useAppContext();

  return (
    <View style={{ flex: 1 }}>
      <Encabezado
        titulo="Joyería Águila Dorada 🦅⚜️"
        subtitulo="Buscar Productos"
        abrirDrawer={abrirDrawer}
      />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        <BarraBusquedaCategorias
          termino={terminoBusqueda}
          onCambiarTermino={setTerminoBusqueda}
          categoriaSeleccionada={categoriaSeleccionada}
          onCambiarCategoria={setCategoriaSeleccionada}
        />

        <List.Section title={`Resultados (${productosFiltrados.length})`}>
          {productosFiltrados.length > 0 ? (
            productosFiltrados.map((p) => (
              <List.Item
                key={p.id}
                title={p.nombre}
                description={`$${p.precio.toLocaleString("es-CO")}`}
                titleNumberOfLines={2}
                descriptionStyle={{ fontWeight: 'bold' }}
                left={(props) => (
                  <Avatar.Image {...props} size={56} source={{ uri: p.imagen }} />
                )}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => setProductoDetalle(p)}
                style={{ marginBottom: 8, backgroundColor: 'white', borderRadius: 8 }}
              />
            ))
          ) : (
            <View style={[estilosGlobales.contenedorCentrado, { minHeight: 200 }]}>
              <Text>No hay resultados para tu búsqueda.</Text>
            </View>
          )}
        </List.Section>
      </ScrollView>
    </View>
  );
}