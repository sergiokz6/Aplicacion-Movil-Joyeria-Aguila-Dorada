import * as React from "react";
import { View, ScrollView } from "react-native";
import { Dialog, Button, TextInput, Chip } from "react-native-paper";
import categorias from "../datos/categorias";

const categoriasDisponibles = categorias.filter((c) => c !== "Todos");
const imagenPorDefecto =
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200";

export default function PantallaAgregarProducto({
  visible,
  onCerrar,
  onGuardar,
}) {
  const [nombre, setNombre] = React.useState("");
  const [precioTexto, setPrecioTexto] = React.useState("");
  const [categoria, setCategoria] = React.useState(
    categoriasDisponibles[0] ?? "Accesorios"
  );
  const [imagen, setImagen] = React.useState("");
  const [descripcion, setDescripcion] = React.useState("");

  React.useEffect(() => {
    if (!visible) return;
    setNombre("");
    setPrecioTexto("");
    setCategoria(categoriasDisponibles[0] ?? "Accesorios");
    setImagen("");
    setDescripcion("");
  }, [visible]);

  const precioNumero = Number(precioTexto.replace(/\D/g, ""));
  const formularioValido =
    nombre.trim().length > 0 && !isNaN(precioNumero) && precioNumero > 0;

  const guardar = () => {
    const nuevo = {
      nombre: nombre.trim(),
      precio: precioNumero,
      categoria,
      imagen: imagen.trim() || imagenPorDefecto,
      descripcion: descripcion.trim() || "Sin descripción",
    };
    onGuardar?.(nuevo);
    onCerrar?.();
  };

  return (
    <Dialog visible={visible} onDismiss={onCerrar}>
      <Dialog.Icon icon="plus-box" />
      <Dialog.Title>Agregar producto</Dialog.Title>
      <Dialog.Content>
        <ScrollView style={{ maxHeight: 360 }}>
          <TextInput
            label="Nombre"
            value={nombre}
            onChangeText={setNombre}
            mode="outlined"
            style={{ marginBottom: 12 }}
          />

          <TextInput
            label="Precio (COP)"
            value={precioTexto}
            onChangeText={setPrecioTexto}
            keyboardType="numeric"
            mode="outlined"
            style={{ marginBottom: 12 }}
            placeholder="Ej: 199000"
          />

          <View style={{ marginBottom: 8 }}>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {categoriasDisponibles.map((cat) => (
                <Chip
                  key={cat}
                  selected={categoria === cat}
                  onPress={() => setCategoria(cat)}
                  compact
                  style={{ marginRight: 8, marginBottom: 8 }}
                >
                  {cat}
                </Chip>
              ))}
            </View>
          </View>

          <TextInput
            label="URL de imagen (opcional)"
            value={imagen}
            onChangeText={setImagen}
            mode="outlined"
            style={{ marginBottom: 12 }}
            placeholder="https://..."
          />

          <TextInput
            label="Descripción"
            value={descripcion}
            onChangeText={setDescripcion}
            mode="outlined"
            multiline
            numberOfLines={3}
          />
        </ScrollView>
      </Dialog.Content>
      <Dialog.Actions>
        <Button onPress={onCerrar}>Cancelar</Button>
        <Button mode="contained" onPress={guardar} disabled={!formularioValido}>
          Guardar
        </Button>
      </Dialog.Actions>
    </Dialog>
  );
}
