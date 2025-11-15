// src/estilos/estilosGlobales.js
// NOTA: Se agregó un estilo para el botón flotante (FAB) para asegurar su posición.
import { StyleSheet, Dimensions } from "react-native";
const { width } = Dimensions.get("window");

const estilosGlobales = StyleSheet.create({
  contenedorCentrado: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  itemLista: {
    width: "100%",
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  itemCuadricula: {
    width: "50%",
    padding: 6,
  },
  superficieProducto: {
    borderRadius: 12,
    overflow: "hidden",
  },
  imagenProducto: {
    width: "100%",
    height: 160,
  },
  filaEntre: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 8,
  },
  filaChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  badgeCarrito: {
    position: "absolute",
    top: 6,
    right: 6,
    backgroundColor: '#FFD700',
    color: '#1A1A1A',
    fontWeight: 'bold',
  },
  anchoDrawer: Math.min(320, width * 0.85),
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default estilosGlobales;