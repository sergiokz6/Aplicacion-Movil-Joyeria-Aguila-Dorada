import * as React from "react";
import { View, ScrollView } from "react-native";
import {
  Portal,
  Modal,
  Text,
  IconButton,
  Button,
  List,
  Divider,
  TextInput,
  useTheme,
} from "react-native-paper";
import { useAppContext } from "../contexto/AppContext";

function PasoCarrito({
  carrito,
  totalCarrito,
  cupon,
  descuentoTotal,
  totalFinal,
  aplicarCupon,
  quitarCupon,
  onSiguiente,
  modificarCantidadCarrito,
  eliminarDelCarrito,
}) {
  const [codigoCupon, setCodigoCupon] = React.useState("");

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 16 }}>
        {carrito.map((item) => (
          <List.Item
            key={item.id}
            title={item.nombre}
            description={`$${item.precio.toLocaleString(
              "es-CO"
            )} x ${item.cantidad}`}
            left={() => (
              <List.Image
                style={{ marginRight: 8 }}
                source={{ uri: item.imagen }}
              />
            )}
            right={() => (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <IconButton
                  icon="minus"
                  size={20}
                  onPress={() => modificarCantidadCarrito(item.id, -1)}
                />
                <Text>{item.cantidad}</Text>
                <IconButton
                  icon="plus"
                  size={20}
                  onPress={() => modificarCantidadCarrito(item.id, 1)}
                />
                <IconButton
                  icon="delete"
                  size={20}
                  onPress={() => eliminarDelCarrito(item.id)}
                />
              </View>
            )}
          />
        ))}

        {!carrito.length && (
          <View
            style={{
              padding: 24,
              alignItems: "center",
            }}
          >
            <Text variant="titleMedium">Tu carrito está vacío.</Text>
          </View>
        )}

        <Divider style={{ marginVertical: 12 }} />

        <Text variant="titleMedium" style={{ marginBottom: 8 }}>
          Cupón de descuento
        </Text>
        <View style={{ flexDirection: "row", gap: 8, marginBottom: 8 }}>
          <TextInput
            mode="outlined"
            placeholder="Ingresa un cupón"
            value={codigoCupon}
            onChangeText={setCodigoCupon}
            style={{ flex: 1 }}
          />
          <Button
            mode="contained"
            onPress={() => {
              if (codigoCupon.trim()) {
                aplicarCupon(codigoCupon.trim());
              }
            }}
          >
            Aplicar
          </Button>
        </View>
        {cupon && (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <Text>
              Cupón aplicado: {cupon.codigo} (
              {Math.round(cupon.descuento * 100)}%)
            </Text>
            <Button mode="text" onPress={quitarCupon}>
              Quitar
            </Button>
          </View>
        )}

        <Divider style={{ marginVertical: 12 }} />

        <View style={{ gap: 4 }}>
          <Text>Subtotal: ${totalCarrito.toLocaleString("es-CO")}</Text>
          <Text>Descuento: -${descuentoTotal.toLocaleString("es-CO")}</Text>
          <Text variant="titleMedium">
            Total: ${totalFinal.toLocaleString("es-CO")}
          </Text>
        </View>
      </ScrollView>

      <Button
        mode="contained"
        style={{ marginTop: 8 }}
        disabled={!carrito.length}
        onPress={onSiguiente}
      >
        Continuar con la compra
      </Button>
    </View>
  );
}

function PasoDireccion({ datosDireccion, setDatosDireccion, onAtras, onConfirmar }) {
  const actualizarCampo = (campo, valor) => {
    setDatosDireccion((prev) => ({ ...prev, [campo]: valor }));
  };

  const camposCompletos =
    datosDireccion.nombre.trim() &&
    datosDireccion.direccion.trim() &&
    datosDireccion.ciudad.trim() &&
    datosDireccion.departamento.trim();

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 16 }}>
        <Text variant="titleMedium" style={{ marginBottom: 12 }}>
          Datos de envío
        </Text>
        <TextInput
          mode="outlined"
          label="Nombre completo"
          value={datosDireccion.nombre}
          onChangeText={(t) => actualizarCampo("nombre", t)}
          style={{ marginBottom: 8 }}
        />
        <TextInput
          mode="outlined"
          label="Dirección"
          value={datosDireccion.direccion}
          onChangeText={(t) => actualizarCampo("direccion", t)}
          style={{ marginBottom: 8 }}
        />
        <TextInput
          mode="outlined"
          label="Ciudad"
          value={datosDireccion.ciudad}
          onChangeText={(t) => actualizarCampo("ciudad", t)}
          style={{ marginBottom: 8 }}
        />
        <TextInput
          mode="outlined"
          label="Departamento"
          value={datosDireccion.departamento}
          onChangeText={(t) => actualizarCampo("departamento", t)}
          style={{ marginBottom: 8 }}
        />
      </ScrollView>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          gap: 8,
          marginTop: 8,
        }}
      >
        <Button mode="outlined" onPress={onAtras} style={{ flex: 1 }}>
          Volver
        </Button>
        <Button
          mode="contained"
          onPress={onConfirmar}
          disabled={!camposCompletos}
          style={{ flex: 1 }}
        >
          Confirmar pedido
        </Button>
      </View>
    </View>
  );
}

function PasoConfirmacion({ totalPagado, onCerrar }) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
      }}
    >
      <Text variant="headlineSmall" style={{ textAlign: "center" }}>
        ¡Gracias por tu compra!
      </Text>
      <Text
        variant="bodyLarge"
        style={{ marginTop: 12, textAlign: "center" }}
      >
        Total pagado: ${totalPagado.toLocaleString("es-CO")}
      </Text>

      <Button
        mode="contained"
        style={{ marginTop: 24, alignSelf: "stretch" }}
        onPress={onCerrar}
      >
        Volver al catálogo
      </Button>
    </View>
  );
}

export default function PantallaCarrito() {
  const tema = useTheme();
  const {
    mostrarModalCarrito,
    setMostrarModalCarrito,
    pasoCheckout,
    setPasoCheckout,
    carrito,
    totalCarrito,
    descuentoTotal,
    totalFinal,
    cupon,
    aplicarCupon,
    quitarCupon,
    modificarCantidadCarrito,
    eliminarDelCarrito,
    finalizarCompra,
    resetearFlujoCompra,
  } = useAppContext();

  const [datosDireccion, setDatosDireccion] = React.useState({
    nombre: "",
    direccion: "",
    ciudad: "",
    departamento: "",
  });
  const [totalPagado, setTotalPagado] = React.useState(0);

  const cerrar = () => {
    setMostrarModalCarrito(false);
    setTimeout(() => {
      setPasoCheckout("carrito");
    }, 300);
  };

  const avanzarADireccion = () => {
    setPasoCheckout("direccion");
  };

  const confirmarPedido = async () => {
    setTotalPagado(totalFinal);
    await finalizarCompra(datosDireccion);
  };

  const cerrarDespuesDeConfirmar = () => {
    resetearFlujoCompra();
  };

  return (
    <Portal>
      <Modal
        visible={mostrarModalCarrito}
        onDismiss={cerrar}
        contentContainerStyle={{
          flex: 1,
          marginTop: 40,
          marginHorizontal: 0,
          backgroundColor: tema.colors.background,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          padding: 16,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <IconButton icon="close" onPress={cerrar} />
          <Text variant="titleLarge">
            {pasoCheckout === "carrito"
              ? "Tu carrito"
              : pasoCheckout === "direccion"
              ? "Datos de envío"
              : "Confirmación"}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          {pasoCheckout === "carrito" && (
            <PasoCarrito
              carrito={carrito}
              totalCarrito={totalCarrito}
              cupon={cupon}
              descuentoTotal={descuentoTotal}
              totalFinal={totalFinal}
              aplicarCupon={aplicarCupon}
              quitarCupon={quitarCupon}
              onSiguiente={avanzarADireccion}
              modificarCantidadCarrito={modificarCantidadCarrito}
              eliminarDelCarrito={eliminarDelCarrito}
            />
          )}

          {pasoCheckout === "direccion" && (
            <PasoDireccion
              datosDireccion={datosDireccion}
              setDatosDireccion={setDatosDireccion}
              onAtras={() => setPasoCheckout("carrito")}
              onConfirmar={confirmarPedido}
            />
          )}

          {pasoCheckout === "confirmacion" && (
            <PasoConfirmacion
              totalPagado={totalPagado}
              onCerrar={cerrarDespuesDeConfirmar}
            />
          )}
        </View>
      </Modal>
    </Portal>
  );
}
