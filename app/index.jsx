// app/index.jsx
import * as React from "react";
import { ActivityIndicator, View } from "react-native";
import { useTheme } from "react-native-paper";

/**
 * Esta es la pantalla raíz de la aplicación (/).
 * En nuestro caso, el layout raíz (app/_layout.jsx) se encarga
 * de redirigir al usuario a '/(tabs)' o '/(auth)/login'
 * antes de que esta pantalla se muestre.
 *
 * La dejamos como una simple pantalla de carga por si acaso
 * la redirección tarda un instante.
 */
export default function Index() {
  const tema = useTheme();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: tema.colors.background,
      }}
    >
      <ActivityIndicator size="large" />
    </View>
  );
}