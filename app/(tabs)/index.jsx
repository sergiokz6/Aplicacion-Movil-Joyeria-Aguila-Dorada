import * as React from "react";
import {
  SafeAreaView,
  StatusBar,
  DrawerLayoutAndroid,
  View,
} from "react-native";
import { BottomNavigation, Portal, useTheme } from "react-native-paper";
import { useAppContext } from "../../src/contexto/AppContext";
import estilosGlobales from "../../src/estilos/estilosGlobales";

import PantallaInicio from "../../src/pantallas/PantallaInicio";
import PantallaBuscar from "../../src/pantallas/PantallaBuscar";
import PantallaPerfil from "../../src/pantallas/PantallaPerfil";
import PantallaAgregarProducto from "../../src/pantallas/PantallaAgregarProducto";
import PantallaDetalleProducto from "../../src/pantallas/PantallaDetalleProducto";
import DrawerMenu from "../../src/componentes/DrawerMenu";
import PantallaCarrito from "../../src/pantallas/PantallaCarrito";
import PantallaHistorialPedidos from "../../src/pantallas/PantallaHistorialPedidos";

function App() {
  const refDrawer = React.useRef(null);
  const tema = useTheme();

  const {
    indiceRuta,
    setIndiceRuta,
    productoDetalle,
    setProductoDetalle,
    mostrarAgregarPantalla,
    setMostrarAgregarPantalla,
    agregarProducto,
    cerrarOverlays,
  } = useAppContext();

  const abrirDrawer = () => refDrawer.current?.openDrawer();
  const cerrarDrawer = () => refDrawer.current?.closeDrawer();

  const [rutas] = React.useState([
    { key: "inicio", title: "Inicio", focusedIcon: "home" },
    { key: "buscar", title: "Buscar", focusedIcon: "magnify" },
    { key: "historial", title: "Historial", focusedIcon: "history" },
    { key: "perfil", title: "Perfil", focusedIcon: "account-circle" },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    inicio: () => <PantallaInicio abrirDrawer={abrirDrawer} />,
    buscar: () => <PantallaBuscar abrirDrawer={abrirDrawer} />,
    historial: () => <PantallaHistorialPedidos abrirDrawer={abrirDrawer} />,
    perfil: () => <PantallaPerfil abrirDrawer={abrirDrawer} />,
  });

  return (
    <View style={{ flex: 1 }}>
      <StatusBar
        barStyle={tema.dark ? "light-content" : "dark-content"}
        backgroundColor="transparent"
        translucent
      />
      <DrawerLayoutAndroid
        ref={refDrawer}
        drawerWidth={estilosGlobales.anchoDrawer}
        drawerPosition="left"
        renderNavigationView={() => <DrawerMenu cerrarDrawer={cerrarDrawer} />}
      >
        <SafeAreaView
          style={{ flex: 1, backgroundColor: tema.colors.background }}
        >
          <BottomNavigation
            navigationState={{ index: indiceRuta, routes: rutas }}
            onIndexChange={setIndiceRuta}
            shifting
            sceneAnimationEnabled
            renderScene={renderScene}
          />
        </SafeAreaView>
        <Portal>
          <PantallaDetalleProducto
            producto={productoDetalle}
            onCerrar={() => setProductoDetalle(null)}
          />
          <PantallaAgregarProducto
            visible={mostrarAgregarPantalla}
            onCerrar={() => setMostrarAgregarPantalla(false)}
            onGuardar={agregarProducto}
          />
          <PantallaCarrito />
        </Portal>
      </DrawerLayoutAndroid>
    </View>
  );
}

export default function IndexPrincipal() {
  return <App />;
}
