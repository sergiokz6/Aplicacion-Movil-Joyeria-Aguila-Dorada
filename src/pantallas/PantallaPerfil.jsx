import * as React from "react";
import { View, ScrollView } from "react-native";
import {
  Avatar,
  Text,
  List,
  Switch,
  Button,
  Divider,
  useTheme,
} from "react-native-paper";
import Encabezado from "../componentes/Encabezado";
import { useAppContext } from "../contexto/AppContext";
import { router } from "expo-router";

export default function PantallaPerfil({ abrirDrawer }) {
  const { modoOscuro, setModoOscuro, usuario, logout, setIndiceRuta } =
    useAppContext();
  const tema = useTheme();

  const nombreUsuario = usuario?.email.split("@")[0] || "Usuario";

  const irAHistorial = () => {
    setIndiceRuta(2);
  };

  return (
    <View style={{ flex: 1 }}>
      <Encabezado
        titulo="Joyería Águila Dorada 🦅⚜️"
        subtitulo="Mi Perfil"
        abrirDrawer={abrirDrawer}
      />

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={{ alignItems: "center", marginBottom: 24 }}>
          <Avatar.Text
            size={80}
            label={nombreUsuario.charAt(0).toUpperCase()}
          />
          <Text
            variant="headlineSmall"
            style={{ marginTop: 16, textTransform: "capitalize" }}
          >
            {nombreUsuario}
          </Text>
          <Text
            variant="bodyMedium"
            style={{ color: tema.colors.onSurfaceVariant }}
          >
            {usuario?.email}
          </Text>
        </View>

        <List.Section>
          <List.Subheader>Mi Cuenta</List.Subheader>
          <List.Item
            title="Historial de Pedidos"
            description="Revisa tus compras anteriores"
            left={(props) => <List.Icon {...props} icon="history" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={irAHistorial}
          />
          <List.Item
            title="Mis Favoritos"
            description="Ver los artículos guardados"
            left={(props) => <List.Icon {...props} icon="heart-outline" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push("/favoritos")}
          />
        </List.Section>

        <Divider />

        <List.Section>
          <List.Subheader>Configuración</List.Subheader>
          <List.Item
            title="Modo oscuro"
            left={(props) => <List.Icon {...props} icon="theme-light-dark" />}
            right={() => (
              <Switch value={modoOscuro} onValueChange={setModoOscuro} />
            )}
            onPress={() => setModoOscuro(!modoOscuro)}
          />
        </List.Section>

        <Button
          icon="logout"
          mode="contained-tonal"
          onPress={logout}
          style={{ marginTop: 24, paddingVertical: 8 }}
        >
          Cerrar Sesión
        </Button>
      </ScrollView>
    </View>
  );
}
