// src/componentes/DialogoResena.jsx
import * as React from "react";
import { View, ScrollView } from "react-native";
import {
  Portal,
  Dialog,
  Button,
  TextInput,
  Text,
  ActivityIndicator, // Para mostrar carga
} from "react-native-paper";
import { useAppContext } from "../contexto/AppContext";
import ComponenteEstrellasInput from "./ComponenteEstrellasInput"; // Importamos el componente de estrellas

/**
 * Diálogo para escribir y enviar una nueva reseña para un producto.
 */
export default function DialogoResena({ producto, visible, onDismiss }) {
  const { usuario, agregarResena } = useAppContext(); // <-- Traeremos 'agregarResena' del contexto
  const [calificacion, setCalificacion] = React.useState(0);
  const [comentario, setComentario] = React.useState("");
  const [cargando, setCargando] = React.useState(false);

  // Limpiamos los campos cada vez que el diálogo se cierra o el producto cambia
  React.useEffect(() => {
    if (!visible) {
      setTimeout(() => {
        setCalificacion(0);
        setComentario("");
        setCargando(false);
      }, 200); // Pequeño retraso para que no se vea el reseteo al cerrar
    }
  }, [visible]);

  const handleEnviarResena = async () => {
    if (calificacion === 0) {
      // Podríamos usar el snackbar, pero por ahora es más simple
      alert("Por favor, selecciona una calificación.");
      return;
    }

    if (!comentario.trim()) {
      alert("Por favor, escribe un comentario.");
      return;
    }

    setCargando(true);
    // 1. Llamamos a la función del contexto (que crearemos en el siguiente paso)
    const exito = await agregarResena(producto.id, {
      calificacion,
      comentario: comentario.trim(),
      // Guardamos el ID y nombre del usuario para mostrarlo
      usuarioId: usuario?.uid, 
      nombreUsuario: usuario?.email.split("@")[0] || "Anónimo",
    });

    setCargando(false);

    // Si la reseña se agregó con éxito, cerramos el diálogo
    if (exito) {
      onDismiss();
    }
    // La función 'agregarResena' en el contexto se encargará de mostrar
    // los mensajes de éxito o error en el Snackbar.
  };

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onDismiss}>
        <Dialog.Icon icon="star-plus-outline" />
        <Dialog.Title style={{ textAlign: "center" }}>
          Evalúa este producto
        </Dialog.Title>
        <Dialog.ScrollArea>
          <ScrollView contentContainerStyle={{ paddingHorizontal: 0 }}>
            <Text
              variant="titleMedium"
              style={{ textAlign: "center", marginBottom: 8 }}
            >
              {producto?.nombre}
            </Text>

            {/* Componente para seleccionar estrellas */}
            <ComponenteEstrellasInput
              calificacion={calificacion}
              onCalificacionChange={setCalificacion}
            />

            <TextInput
              label="Tu comentario"
              value={comentario}
              onChangeText={setComentario}
              mode="outlined"
              multiline
              numberOfLines={4}
              style={{ marginHorizontal: 24, marginVertical: 8 }} // Ajuste de margen
              disabled={cargando}
            />
          </ScrollView>
        </Dialog.ScrollArea>
        <Dialog.Actions>
          <Button onPress={onDismiss} disabled={cargando}>
            Cancelar
          </Button>
          <Button
            mode="contained"
            onPress={handleEnviarResena}
            loading={cargando}
            disabled={cargando}
          >
            Enviar Reseña
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}   