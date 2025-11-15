// app//_layout.jsx
import * as React from 'react';
import { Slot, router } from 'expo-router';
import { AppProvider, useAppContext } from '../src/contexto/AppContext';
import { ActivityIndicator, View } from 'react-native';
import { PaperProvider, MD3LightTheme, MD3DarkTheme, Snackbar } from 'react-native-paper';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

function crearTema(oscuro) {
    const base = oscuro ? MD3DarkTheme : MD3LightTheme;
    const primario = "#FFD700";
    const textoSobrePrimario = "#1A1A1A";
    const coloresBase = { 
        primary: primario, 
        onPrimary: textoSobrePrimario, 
        error: base.colors.error, 
        success: "#2E7D32",
        secondaryContainer: primario,
        onSecondaryContainer: textoSobrePrimario,
    };
    const colores = oscuro 
        ? { ...base.colors, ...coloresBase, background: "#121212", surface: "#1E1E1E", surfaceVariant: "#2A2A2A", onBackground: "#FFFFFF", onSurface: "#FFFFFF", outline: "#5F5F5F" } 
        : { ...base.colors, ...coloresBase, background: "#F5F5F5", surface: "#FFFFFF", surfaceVariant: "#EEEEEE", onBackground: "#000000", onSurface: "#000000", outline: "#D0D0D0" };
    
    return { ...base, roundness: 12, colors: colores };
}

function LayoutRaiz() {
    const { 
        usuario, cargandoAuth, modoOscuro, 
        mensajeSnack, tonoSnack, mostrarSnack, setMostrarSnack 
    } = useAppContext();
    const tema = React.useMemo(() => crearTema(modoOscuro), [modoOscuro]);

    React.useEffect(() => {
        if (cargandoAuth) return;
        if (usuario) {
            router.replace('/(tabs)');
        } else {
            router.replace('/(auth)/login');
        }
    }, [usuario, cargandoAuth]);

    if (cargandoAuth) {
        return <ActivityIndicator size="large" style={{flex: 1}} />;
    }

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <PaperProvider theme={tema}>
                <Slot />
                <Snackbar
                  visible={mostrarSnack}
                  onDismiss={() => setMostrarSnack(false)}
                  duration={3000}
                  style={{
                    backgroundColor: (tonoSnack && tema.colors[tonoSnack]) || tema.colors.surfaceVariant,
                  }}
                >
                  {mensajeSnack}
                </Snackbar>
            </PaperProvider>
        </GestureHandlerRootView>
    );
}

export default function LayoutPrincipal() {
  return (
    <AppProvider>
      <LayoutRaiz />
    </AppProvider>
  );
}