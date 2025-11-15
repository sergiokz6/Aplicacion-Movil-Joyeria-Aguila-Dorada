import * as React from "react";
import { View, FlatList } from "react-native";
import {
  Text,
  List,
  Avatar,
  Divider,
  ActivityIndicator,
  useTheme,
} from "react-native-paper";
import Encabezado from "../componentes/Encabezado";
import { useAppContext } from "../contexto/AppContext";
import estilosGlobales from "../estilos/estilosGlobales";

export default function PantallaHistorialPedidos({ abrirDrawer }) {
  const { historialPedidos, cargandoDatosUsuario } = useAppContext();
  const tema = useTheme();

  const renderItem = ({ item: pedido }) => {
    const fecha = new Date(pedido.fecha);
    const fechaFormateada = fecha.toLocaleString("es-CO");
    const totalFormateado = pedido.total.toLocaleString("es-CO");

    return (
      <List.Accordion
        title={`Pedido #${pedido.id?.slice(-6) || "—"}`}
        description={`Fecha: ${fechaFormateada}\nEstado: ${pedido.estado}  ·  Total: $${totalFormateado}`}
        descriptionNumberOfLines={3}
        left={(props) => <List.Icon {...props} icon="receipt" />}
        style={{
          backgroundColor: tema.colors.surface,
          borderBottomWidth: 1,
          borderBottomColor:
            tema.colors.surfaceVariant || "rgba(0,0,0,0.08)",
        }}
        titleStyle={{ fontWeight: "bold" }}
      >
        <View
          style={{
            paddingHorizontal: 16,
            paddingBottom: 12,
            backgroundColor:
              tema.colors.surfaceVariant || tema.colors.surface,
          }}
        >
          <Text variant="titleSmall" style={{ marginTop: 8 }}>
            Enviado a:
          </Text>
          <Text variant="bodySmall">
            {pedido.direccion?.nombre} · {pedido.direccion?.direccion}
          </Text>
          <Text variant="bodySmall">
            {pedido.direccion?.ciudad} - {pedido.direccion?.departamento}
          </Text>

          <Text
            variant="titleSmall"
            style={{ marginTop: 12, marginBottom: 4 }}
          >
            Items
          </Text>
          {pedido.items?.map((item) => (
            <List.Item
              key={item.id}
              title={`${item.nombre} (x${item.cantidad})`}
              description={`$${(
                item.precio * item.cantidad
              ).toLocaleString("es-CO")}`}
              left={() => (
                <Avatar.Image size={40} source={{ uri: item.imagen }} />
              )}
            />
          ))}
        </View>
      </List.Accordion>
    );
  };

  const contenido = () => {
    if (cargandoDatosUsuario) {
      return (
        <View
          style={[
            estilosGlobales.contenedorCentrado,
            { flex: 1, backgroundColor: tema.colors.background },
          ]}
        >
          <ActivityIndicator size="large" color={tema.colors.primary} />
          <Text style={{ marginTop: 12 }}>Cargando historial...</Text>
        </View>
      );
    }

    if (!historialPedidos.length) {
      return (
        <View
          style={[
            estilosGlobales.contenedorCentrado,
            { flex: 1, paddingHorizontal: 16 },
          ]}
        >
          <Avatar.Icon icon="clipboard-list-outline" size={72} />
          <Text
            variant="titleMedium"
            style={{ marginTop: 16, textAlign: "center" }}
          >
            Aún no tienes pedidos.
          </Text>
          <Text
            variant="bodyMedium"
            style={{ marginTop: 8, textAlign: "center" }}
          >
            Cuando realices una compra, aparecerá aquí el detalle de tu
            historial.
          </Text>
        </View>
      );
    }

    return (
      <FlatList
        data={historialPedidos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => (
          <Divider
            style={{
              height: 1,
              backgroundColor:
                tema.colors.surfaceVariant || "rgba(0,0,0,0.08)",
            }}
          />
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <Encabezado
        titulo="Joyería Águila Dorada 🦅⚜️"
        subtitulo="Historial de Pedidos"
        abrirDrawer={abrirDrawer}
      />
      {contenido()}
    </View>
  );
}
