import * as React from "react";
import { View, FlatList } from "react-native";
import {
  Text,
  List,
  Avatar,
  ActivityIndicator,
  Divider,
  useTheme,
} from "react-native-paper";
import Encabezado from "../componentes/Encabezado";
import { useAppContext } from "../contexto/AppContext";
import estilosGlobales from "../estilos/estilosGlobales";

export default function PantallaNotificaciones() {
  const { notificaciones, marcarNotificacionesComoLeidas } = useAppContext();
  const tema = useTheme();

  React.useEffect(() => {
    marcarNotificacionesComoLeidas();
  }, []);

  const obtenerIcono = (tipo) => {
    if (tipo === "promo") return "sale";
    if (tipo === "pedido") return "package-variant-closed";
    if (tipo === "sistema") return "information-outline";
    return "bell-outline";
  };

  const renderItem = ({ item }) => {
    const titulo = item.titulo || item.title || "Notificación";
    const descripcion = item.descripcion || item.mensaje || "";
    const fecha = item.fecha
      ? new Date(item.fecha).toLocaleString("es-CO")
      : "";

    return (
      <List.Item
        title={titulo}
        description={
          fecha ? `${descripcion}\n${fecha}` : descripcion
        }
        descriptionNumberOfLines={3}
        left={(props) =>
          item.icono ? (
            <Avatar.Icon
              {...props}
              icon={item.icono}
              style={{ backgroundColor: tema.colors.primary }}
            />
          ) : (
            <List.Icon
              {...props}
              icon={obtenerIcono(item.tipo)}
            />
          )
        }
        right={(props) =>
          item.leida ? null : (
            <List.Icon
              {...props}
              icon="circle"
              color={tema.colors.primary}
            />
          )
        }
        style={{
          backgroundColor: item.leida
            ? tema.colors.surface
            : tema.colors.surfaceVariant || tema.colors.surface,
        }}
      />
    );
  };

  const contenido = () => {
    if (!notificaciones) {
      return (
        <View
          style={[
            estilosGlobales.contenedorCentrado,
            { flex: 1, backgroundColor: tema.colors.background },
          ]}
        >
          <ActivityIndicator size="large" color={tema.colors.primary} />
          <Text style={{ marginTop: 12 }}>Cargando notificaciones...</Text>
        </View>
      );
    }

    if (!notificaciones.length) {
      return (
        <View
          style={[
            estilosGlobales.contenedorCentrado,
            { flex: 1, paddingHorizontal: 16 },
          ]}
        >
          <Avatar.Icon icon="bell-off-outline" size={72} />
          <Text
            variant="titleMedium"
            style={{ marginTop: 16, textAlign: "center" }}
          >
            No tienes notificaciones
          </Text>
          <Text
            variant="bodyMedium"
            style={{ marginTop: 8, textAlign: "center" }}
          >
            Te avisaremos aquí cuando tengamos novedades sobre tus pedidos o
            promociones.
          </Text>
        </View>
      );
    }

    return (
      <FlatList
        data={notificaciones}
        keyExtractor={(item, index) => item.id || String(index)}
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
        subtitulo="Notificaciones"
        mostrarBotonAtras
      />
      {contenido()}
    </View>
  );
}
