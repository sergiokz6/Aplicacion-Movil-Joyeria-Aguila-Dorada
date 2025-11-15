import * as React from "react";
import { View } from "react-native";
import {
  Appbar,
  Badge,
  IconButton,
  useTheme,
} from "react-native-paper";
import { router } from "expo-router";
import { useAppContext } from "../contexto/AppContext";

export default function Encabezado({
  titulo,
  subtitulo,
  abrirDrawer,
  mostrarBotonAtras,
}) {
  const tema = useTheme();
  const {
    notificacionesNoLeidas,
    contadorCarrito,
    setMostrarModalCarrito,
    setIndiceRuta,
  } = useAppContext();

  const irANotificaciones = () => {
    router.push("/notificaciones");
  };

  const abrirCarrito = () => {
    setMostrarModalCarrito(true);
  };

  const irAPerfil = () => {
    setIndiceRuta(3);
  };

  return (
    <Appbar.Header
      mode="center-aligned"
      elevated
      style={{ backgroundColor: tema.colors.surface }}
    >
      {mostrarBotonAtras ? (
        <Appbar.BackAction onPress={() => router.back()} />
      ) : abrirDrawer ? (
        <Appbar.Action icon="menu" onPress={abrirDrawer} />
      ) : null}

      <Appbar.Content title={titulo} subtitle={subtitulo} />

      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <View>
          <IconButton
            icon="bell-outline"
            onPress={irANotificaciones}
          />
          {notificacionesNoLeidas > 0 && (
            <Badge
              visible
              size={16}
              style={{
                position: "absolute",
                top: 2,
                right: 2,
              }}
            >
              {notificacionesNoLeidas}
            </Badge>
          )}
        </View>

        <View>
          <IconButton
            icon="cart-outline"
            onPress={abrirCarrito}
          />
          {contadorCarrito > 0 && (
            <Badge
              visible
              size={16}
              style={{
                position: "absolute",
                top: 2,
                right: 2,
              }}
            >
              {contadorCarrito}
            </Badge>
          )}
        </View>

        <IconButton
          icon="account-circle"
          onPress={irAPerfil}
        />
      </View>
    </Appbar.Header>
  );
}
