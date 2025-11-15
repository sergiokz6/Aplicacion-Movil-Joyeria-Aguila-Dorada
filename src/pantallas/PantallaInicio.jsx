import * as React from "react";
import { View, FlatList } from "react-native";
import {
  FAB,
  SegmentedButtons,
  Text,
  Button,
  Portal,
  useTheme,
} from "react-native-paper";
import Encabezado from "../componentes/Encabezado";
import TarjetaProducto from "../componentes/TarjetaProducto";
import TarjetaProductoEsqueleto from "../componentes/TarjetaProductoEsqueleto";
import { useAppContext } from "../contexto/AppContext";
import estilosGlobales from "../estilos/estilosGlobales";
import DialogoOrdenar from "../componentes/DialogoOrdenar";

export default function PantallaInicio({ abrirDrawer }) {
  const {
    cargando,
    productosFiltrados,
    setMostrarAgregarPantalla,
    usuario,
  } = useAppContext();
  const [vista, setVista] = React.useState("cuadricula");
  const [dialogoOrdenarVisible, setDialogoOrdenarVisible] =
    React.useState(false);
  const tema = useTheme();

  const datosDeCarga = React.useMemo(() => Array(6).fill({}), []);

  return (
    <View style={{ flex: 1 }}>
      <Encabezado
        titulo="Joyería Águila Dorada 🦅⚜️"
        subtitulo="Catálogo"
        abrirDrawer={abrirDrawer}
      />

      <Portal>
        <DialogoOrdenar
          visible={dialogoOrdenarVisible}
          onDismiss={() => setDialogoOrdenarVisible(false)}
        />
      </Portal>

      {cargando ? (
        <FlatList
          data={datosDeCarga}
          key={`skeleton-${vista}`}
          keyExtractor={(_, index) => `skeleton-${index}`}
          numColumns={vista === "cuadricula" ? 2 : 1}
          renderItem={() => <TarjetaProductoEsqueleto vista={vista} />}
          contentContainerStyle={{ padding: 12 }}
        />
      ) : (
        <FlatList
          data={productosFiltrados}
          key={vista}
          keyExtractor={(item) => item.id}
          numColumns={vista === "cuadricula" ? 2 : 1}
          renderItem={({ item }) => (
            <TarjetaProducto producto={item} vista={vista} />
          )}
          ListHeaderComponent={
            <View
              style={{
                paddingHorizontal: 16,
                paddingTop: 16,
                paddingBottom: 12,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: 8,
                  flexWrap: "wrap",
                }}
              >
                <SegmentedButtons
                  style={{ flexBasis: 240, flexGrow: 1 }}
                  value={vista}
                  onValueChange={setVista}
                  buttons={[
                    {
                      value: "cuadricula",
                      label: "Cuadrícula",
                      icon: "view-grid",
                    },
                    { value: "lista", label: "Lista", icon: "view-list" },
                  ]}
                />
                <Button
                  icon="sort"
                  mode="outlined"
                  onPress={() => setDialogoOrdenarVisible(true)}
                  style={{ flexGrow: 1 }}
                >
                  Ordenar
                </Button>
              </View>
            </View>
          }
          contentContainerStyle={{ paddingHorizontal: 6, paddingBottom: 120 }}
          ListEmptyComponent={
            <View
              style={[estilosGlobales.contenedorCentrado, { minHeight: 400 }]}
            >
              <Text>No se encontraron productos.</Text>
            </View>
          }
        />
      )}

      {usuario?.rol === "admin" && (
        <FAB
          icon="plus"
          label="Agregar"
          style={[
            estilosGlobales.fab,
            { backgroundColor: tema.colors.primary },
          ]}
          onPress={() => setMostrarAgregarPantalla(true)}
        />
      )}
    </View>
  );
}
