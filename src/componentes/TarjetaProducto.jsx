// src/componentes/TarjetaProducto.jsx
// NOTA: La tarjeta ahora incluye el componente de estrellas y un botón para
// añadir/quitar de favoritos, que cambia de apariencia dinámicamente.

import * as React from "react";
import { View, Image } from "react-native";
import { Surface, Button, TouchableRipple, Text, useTheme, IconButton } from "react-native-paper";
import estilosGlobales from "../estilos/estilosGlobales";
import { useAppContext } from "../contexto/AppContext";
import ComponenteEstrellas from "./ComponenteEstrellas";

export default function TarjetaProducto({ producto, vista = "lista" }) {
  const tema = useTheme();
  const { agregarAlCarrito, setProductoDetalle, toggleFavorito, esFavorito } = useAppContext();
  const enCuadricula = vista === "cuadricula";
  const esProdFavorito = esFavorito(producto.id);

  return (
    <View style={enCuadricula ? estilosGlobales.itemCuadricula : estilosGlobales.itemLista}>
      <Surface elevation={3} style={[estilosGlobales.superficieProducto, { backgroundColor: tema.colors.surface }]}>
        <TouchableRipple borderless style={{ borderRadius: 12 }} onPress={() => setProductoDetalle(producto)}>
          <>
            <View>
              <Image source={{ uri: producto.imagen }} style={estilosGlobales.imagenProducto} resizeMode="cover"/>
              <IconButton
                icon={esProdFavorito ? "heart" : "heart-outline"}
                iconColor={esProdFavorito ? tema.colors.error : tema.colors.onSurface}
                size={24}
                style={{ position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
                onPress={() => toggleFavorito(producto.id)}
              />
            </View>
            <View style={{ padding: 12, gap: 4 }}>
              <Text variant="titleMedium" numberOfLines={1}>{producto.nombre}</Text>
              
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginVertical: 4 }}>
                <ComponenteEstrellas calificacion={producto.calificacion} />
                <Text variant="labelSmall">({producto.numResenas})</Text>
              </View>

              <Text variant="bodyLarge" style={{ fontWeight: "bold", marginVertical: 4 }}>
                <Text style={{ color: tema.colors.primary }}>$</Text>
                {producto.precio.toLocaleString("es-CO")}
              </Text>
              
              <Button
                mode="contained"
                icon="cart-plus"
                onPress={() => agregarAlCarrito(producto)}
                style={{ marginTop: 8 }}
              >
                Agregar
              </Button>
            </View>
          </>
        </TouchableRipple>
      </Surface>
    </View>
  );
}