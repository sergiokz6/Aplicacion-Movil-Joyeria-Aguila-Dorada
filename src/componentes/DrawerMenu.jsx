import * as React from "react";
import { View, Alert } from "react-native";
import { Avatar, Drawer, Switch, Text, useTheme, Divider } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useAppContext } from "../contexto/AppContext";

export default function DrawerMenu({ cerrarDrawer }) {
  const tema = useTheme();

  const {
    modoOscuro,
    setModoOscuro,
    setIndiceRuta,
    indiceRuta,
    usuario,
    logout,
    subirCatalogoInicial,
    setMostrarAgregarPantalla,
    cerrarOverlays,
  } = useAppContext();

  const navegarATab = (indice) => {
    setIndiceRuta(indice);
    cerrarDrawer?.();
  };

  const navegarARuta = (ruta) => {
    router.push(ruta);
    cerrarDrawer?.();
  };

  const handleLogout = () => {
    cerrarDrawer?.();
    setTimeout(() => {
      logout();
    }, 300);
  };

  const nombreUsuario = usuario?.email?.split("@")[0] || "Usuario";

  const handleSubirCatalogo = () => {
    cerrarDrawer?.();
    Alert.alert(
      "Confirmar subida",
      "¿Estás seguro de que quieres subir el catálogo inicial a Firestore? Haz esto solo una vez.",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Subir", style: "destructive", onPress: subirCatalogoInicial },
      ]
    );
  };

  const handleAbrirDialogoAgregar = () => {
    setMostrarAgregarPantalla(true);
    cerrarDrawer?.();
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: tema.colors.surface }}
      edges={["top", "bottom"]}
    >
      {usuario && (
        <View
          style={{
            padding: 20,
            flexDirection: "row",
            alignItems: "center",
            gap: 16,
          }}
        >
          <Avatar.Text
            size={48}
            label={nombreUsuario.charAt(0).toUpperCase()}
          />
          <View>
            <Text
              variant="titleMedium"
              style={{ textTransform: "capitalize" }}
            >
              {nombreUsuario}
            </Text>
            <Text
              variant="bodySmall"
              style={{ color: tema.colors.onSurfaceVariant }}
            >
              {usuario.email}
            </Text>
          </View>
        </View>
      )}

      <Divider />

      <Drawer.Section title="Catálogo">
        <Drawer.Item
          label="Inicio"
          icon="home"
          active={indiceRuta === 0}
          onPress={() => navegarATab(0)}
        />
        <Drawer.Item
          label="Buscar"
          icon="magnify"
          active={indiceRuta === 1}
          onPress={() => navegarATab(1)}
        />
        <Drawer.Item
          label="Favoritos"
          icon="heart"
          onPress={() => navegarARuta("/favoritos")}
        />
      </Drawer.Section>

      <Drawer.Section title="Mi Actividad">
        <Drawer.Item
          label="Historial de Pedidos"
          icon="history"
          active={indiceRuta === 2}
          onPress={() => navegarATab(2)}
        />
        <Drawer.Item
          label="Perfil"
          icon="account-circle"
          active={indiceRuta === 3}
          onPress={() => navegarATab(3)}
        />
      </Drawer.Section>

      {usuario?.rol === "admin" && (
        <Drawer.Section title="Administración">
          <Drawer.Item
            label="Agregar producto"
            icon="plus-box"
            onPress={handleAbrirDialogoAgregar}
          />
          <Drawer.Item
            label="Gestionar Usuarios"
            icon="account-group"
            onPress={() => navegarARuta("/(tabs)/gestionUsuarios")}
          />
          <Drawer.Item
            label="Gestionar Pedidos"
            icon="clipboard-list"
            onPress={() => navegarARuta("/(tabs)/gestionPedidos")}
          />
          <Drawer.Item
            label="Subir Catálogo Inicial"
            icon="upload"
            onPress={handleSubirCatalogo}
          />
        </Drawer.Section>
      )}

      <View style={{ flex: 1 }} />

      <Drawer.Section>
        <Divider />
        <Drawer.Item
          label="Modo oscuro"
          icon="theme-light-dark"
          right={() => (
            <Switch
              value={modoOscuro}
              onValueChange={setModoOscuro}
              style={{ marginRight: 10 }}
            />
          )}
          onPress={() => setModoOscuro(!modoOscuro)}
        />
        <Drawer.Item
          label="Cerrar Sesión"
          icon="logout"
          onPress={handleLogout}
        />
      </Drawer.Section>
    </SafeAreaView>
  );
}
