import * as React from "react";
import { View, FlatList } from "react-native";
import {
  List,
  Text,
  Avatar,
  ActivityIndicator,
  Button,
  Dialog,
  Portal,
  RadioButton,
  useTheme,
} from "react-native-paper";
import { collection, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";
import Encabezado from "../componentes/Encabezado";
import { useAppContext } from "../contexto/AppContext";

export default function PantallaGestionUsuarios() {
  const { usuario, mostrarMensaje } = useAppContext();
  const tema = useTheme();

  const [usuarios, setUsuarios] = React.useState([]);
  const [cargando, setCargando] = React.useState(true);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = React.useState(null);
  const [nuevoRol, setNuevoRol] = React.useState("cliente");

  React.useEffect(() => {
    if (usuario?.rol !== "admin") {
      setCargando(false);
      return;
    }

    const refUsuarios = collection(db, "usuarios");
    const unsub = onSnapshot(
      refUsuarios,
      (snapshot) => {
        const listaUsuarios = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));
        setUsuarios(listaUsuarios);
        setCargando(false);
      },
      () => {
        mostrarMensaje("No se pudo cargar la lista de usuarios.", "error");
        setCargando(false);
      }
    );

    return () => unsub();
  }, [usuario]);

  const abrirDialogo = (item) => {
    setUsuarioSeleccionado(item);
    setNuevoRol(item.rol || "cliente");
  };

  const cerrarDialogo = () => {
    setUsuarioSeleccionado(null);
  };

  const handleActualizarRol = async () => {
    if (!usuarioSeleccionado) return;

    const userDocRef = doc(db, "usuarios", usuarioSeleccionado.id);
    try {
      await updateDoc(userDocRef, { rol: nuevoRol });
      mostrarMensaje("Rol actualizado con éxito.");
    } catch (error) {
      mostrarMensaje("Error al actualizar el rol.", "error");
    } finally {
      cerrarDialogo();
    }
  };

  const renderItem = ({ item }) => {
    const esAdmin = item.rol === "admin";
    return (
      <List.Item
        title={item.email}
        description={`Rol: ${esAdmin ? "Administrador" : "Cliente"}`}
        left={(props) => (
          <List.Icon
            {...props}
            icon={esAdmin ? "account-supervisor-circle" : "account-circle-outline"}
          />
        )}
        right={() => (
          <Button mode="outlined" onPress={() => abrirDialogo(item)}>
            Cambiar Rol
          </Button>
        )}
      />
    );
  };

  if (usuario?.rol !== "admin") {
    return (
      <View style={{ flex: 1 }}>
        <Encabezado
          titulo="Administración"
          subtitulo="Gestionar Usuarios"
          mostrarBotonAtras
        />
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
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
            Necesitas ser administrador para ver esta pantalla.
          </Text>
        </View>
      </View>
    );
  }

  if (cargando) {
    return (
      <View style={{ flex: 1 }}>
        <Encabezado
          titulo="Administración"
          subtitulo="Gestionar Usuarios"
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
          <Text style={{ marginTop: 12 }}>Cargando usuarios...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Encabezado
        titulo="Administración"
        subtitulo="Gestionar Usuarios"
        mostrarBotonAtras
      />
      <FlatList
        data={usuarios}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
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
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              paddingTop: 100,
            }}
          >
            <Avatar.Icon icon="account-group-outline" size={64} />
            <Text variant="titleMedium" style={{ marginTop: 16 }}>
              No hay usuarios registrados.
            </Text>
          </View>
        }
      />

      <Portal>
        <Dialog visible={!!usuarioSeleccionado} onDismiss={cerrarDialogo}>
          <Dialog.Title>
            Cambiar rol de {usuarioSeleccionado?.email}
          </Dialog.Title>
          <Dialog.Content>
            <RadioButton.Group
              onValueChange={setNuevoRol}
              value={nuevoRol}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center" }}
              >
                <RadioButton value="cliente" />
                <Text>Cliente</Text>
              </View>
              <View
                style={{ flexDirection: "row", alignItems: "center" }}
              >
                <RadioButton value="admin" />
                <Text>Administrador</Text>
              </View>
            </RadioButton.Group>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={cerrarDialogo}>Cancelar</Button>
            <Button onPress={handleActualizarRol} mode="contained">
              Guardar
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}
