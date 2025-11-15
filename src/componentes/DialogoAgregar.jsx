// src/componentes/DialogoAgregar.jsx
import * as React from "react";
import { View } from "react-native";
import { Portal, Dialog, Button, TextInput, Chip, ScrollView } from "react-native-paper";
import categorias from "../datos/categorias";

export default function DialogoAgregar({ visible, onDismiss, onGuardar }) {
  const [nombre, setNombre] = React.useState("");
  const [precio, setPrecio] = React.useState("");
  const [categoria, setCategoria] = React.useState(categorias[1] || "Celulares");
  const [imagen, setImagen] = React.useState("");
  const [descripcion, setDescripcion] = React.useState("");

  const limpiarCampos = () => {
    setNombre("");
    setPrecio("");
    setCategoria(categorias[1] || "Celulares");
    setImagen("");
    setDescripcion("");
  };

  const guardar = () => {
    if (!nombre.trim()) return;
    const nuevo = {
      id: Date.now().toString(),
      nombre: nombre.trim(),
      precio: Number(precio) || 0,
      categoria,
      imagen: imagen.trim() || "https://via.placeholder.com/800x600.png?text=Producto",
      descripcion: descripcion.trim(),
    };
    onGuardar(nuevo);
    limpiarCampos();
  };

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onDismiss}>
        <Dialog.Title>Agregar producto</Dialog.Title>
        <Dialog.Content>
          <ScrollView>
            <TextInput label="Nombre" value={nombre} onChangeText={setNombre} style={{ marginBottom: 8 }} />
            <TextInput label="Precio" value={precio} onChangeText={setPrecio} keyboardType="numeric" style={{ marginBottom: 8 }} />
            <TextInput label="URL imagen (opcional)" value={imagen} onChangeText={setImagen} style={{ marginBottom: 8 }} />
            <TextInput label="Descripción" value={descripcion} onChangeText={setDescripcion} multiline numberOfLines={3} style={{ marginBottom: 8 }} />
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {categorias.filter(c => c !== "Todos").map((c) => (
                <Chip
                  key={c}
                  selected={categoria === c}
                  onPress={() => setCategoria(c)}
                  compact
                  style={{ marginRight: 8, marginTop: 8 }}
                >
                  {c}
                </Chip>
              ))}
            </View>
          </ScrollView>
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={onDismiss}>Cancelar</Button>
          <Button mode="contained" onPress={() => { guardar(); onDismiss(); }}>
            Guardar
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}
