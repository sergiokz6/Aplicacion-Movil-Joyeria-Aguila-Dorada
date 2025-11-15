import * as React from "react";
import { View, FlatList } from "react-native";
import {
  Text,
  List,
  Avatar,
  Divider,
  useTheme,
  ActivityIndicator,
  Button,
  Dialog,
  Portal,
  RadioButton,
} from "react-native-paper";
import { useAppContext } from "../contexto/AppContext";
import Encabezado from "../componentes/Encabezado";
import { db } from "../firebaseConfig";
import { collectionGroup, query, onSnapshot, orderBy } from "firebase/firestore";

export default function PantallaGestionPedidos() {
  const { usuario, actualizarEstadoPedido } = useAppContext();
  const tema = useTheme();

  const [pedidos, setPedidos] = React.useState([]);
  const [cargando, setCargando] = React.useState(true);
  const [pedidoSeleccionado, setPedidoSeleccionado] = React.useState(null);
  const [nuevoEstado, setNuevoEstado] = React.useState("Pendiente");

  React.useEffect(() => {
    if (usuario?.rol !== "admin") {
      setCargando(false);
      return;
    }

    setCargando(true);
    const q = query(collectionGroup(db, "pedidos"), orderBy("fecha", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const listaPedidos = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));
        setPedidos(listaPedidos);
        setCargando(false);
      },
      () => {
        setCargando(false);
      }
    );

    return () => unsubscribe();
  }, [usuario]);

  const abrirDialogo = (pedido) => {
    setPedidoSeleccionado(pedido);
    setNuevoEstado(pedido.estado);
  };

  const cerrarDialogo = () => {
    setPedidoSeleccionado(null);
  };

  const handleActualizarEstado = async () => {
    if (!pedidoSeleccionado) return;

    await actualizarEstadoPedido(
      pedidoSeleccionado.usuarioId,
      pedidoSeleccionado.id,
      nuevoEstado
    );
    cerrarDialogo();
  };

  if (usuario?.rol !== "admin") {
    return (
      <View style={{ flex: 1 }}>
        <Encabezado
          titulo="Gestión de Pedidos"
          subtitulo="Acceso Denegado"
          mostrarBotonAtras
        />
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          <Avatar.Icon
            icon="alert-octagon"
            size={64}
            style={{ backgroundColor: tema.colors.error }}
          />
          <Text
            variant="headlineSmall"
            style={{ marginTop: 16, textAlign: "center" }}
          >
            Acceso Denegado
          </Text>
          <Text
            variant="bodyLarge"
            style={{ marginTop: 8, textAlign: "center" }}
          >
            Solo los administradores pueden ver esta pantalla.
          </Text>
        </View>
      </View>
    );
  }

  if (cargando) {
    return (
      <View style={{ flex: 1 }}>
        <Encabezado
          titulo="Joyería Águila Dorada"
          subtitulo="Gestión de Pedidos"
          mostrarBotonAtras
        />
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ActivityIndicator size="large" color={tema.colors.primary} />
          <Text style={{ marginTop: 12 }}>Cargando pedidos...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Encabezado
        titulo="Joyería Águila Dorada"
        subtitulo="Gestión de Pedidos"
        mostrarBotonAtras
      />
      <FlatList
        data={pedidos}
        keyExtractor={(item) => item.id}
        renderItem={({ item: pedido }) => (
          <List.Accordion
            key={pedido.id}
            title={`Pedido #${pedido.id.slice(-6)}`}
            description={`Cliente: ${pedido.emailUsuario}\nTotal: $${pedido.total.toLocaleString(
              "es-CO"
            )}`}
            descriptionNumberOfLines={3}
            left={(props) => <List.Icon {...props} icon="receipt" />}
            titleStyle={{ fontWeight: "bold" }}
            style={{
              backgroundColor: tema.colors.surface,
              borderBottomWidth: 1,
              borderBottomColor:
                tema.colors.outlineVariant || tema.colors.backdrop,
            }}
          >
            <View
              style={{
                padding: 16,
                backgroundColor:
                  tema.colors.surfaceVariant || tema.colors.surface,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text variant="titleMedium">Estado: {pedido.estado}</Text>
                <Button mode="contained-tonal" onPress={() => abrirDialogo(pedido)}>
                  Actualizar
                </Button>
              </View>
              <Text variant="bodySmall" style={{ marginTop: 4 }}>
                Fecha: {new Date(pedido.fecha).toLocaleString("es-CO")}
              </Text>
              <Text
                variant="bodySmall"
                style={{ marginTop: 4, marginBottom: 12 }}
              >
                Enviar a: {pedido.direccion?.nombre} (
                {pedido.direccion?.direccion})
              </Text>

              <Divider />
              <Text
                variant="titleMedium"
                style={{ marginVertical: 8 }}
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
        )}
        ItemSeparatorComponent={() => (
          <View
            style={{
              height: 1,
              backgroundColor: tema.colors.surfaceVariant || "#eeeeee",
            }}
          />
        )}
        ListEmptyComponent={
          <View
            style={{
              alignItems: "center",
              paddingTop: 100,
            }}
          >
            <Avatar.Icon icon="clipboard-list-outline" size={64} />
            <Text variant="titleMedium" style={{ marginTop: 16 }}>
              No hay pedidos
            </Text>
          </View>
        }
      />

      <Portal>
        <Dialog visible={!!pedidoSeleccionado} onDismiss={cerrarDialogo}>
          <Dialog.Title>Actualizar Estado del Pedido</Dialog.Title>
          <Dialog.Content>
            <RadioButton.Group
              onValueChange={setNuevoEstado}
              value={nuevoEstado}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <RadioButton value="Pendiente" />
                <Text>Pendiente</Text>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <RadioButton value="Enviado" />
                <Text>Enviado</Text>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <RadioButton value="Entregado" />
                <Text>Entregado</Text>
              </View>
            </RadioButton.Group>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={cerrarDialogo}>Cancelar</Button>
            <Button onPress={handleActualizarEstado} mode="contained">
              Guardar
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}
