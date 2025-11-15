import * as React from "react";
import { View, Image, ScrollView } from "react-native";
import {
  Modal,
  Portal,
  Text,
  Button,
  useTheme,
  IconButton,
  Chip,
  Divider,
  List,
  Avatar,
  ActivityIndicator,
} from "react-native-paper";
import { useAppContext } from "../contexto/AppContext";
import { db } from "../firebaseConfig";
import { collection, query, onSnapshot, orderBy } from "firebase/firestore";
import ComponenteEstrellas from "../componentes/ComponenteEstrellas";
import DialogoResena from "../componentes/DialogoResena";

export default function PantallaDetalleProducto({ producto, onCerrar }) {
  const tema = useTheme();
  const { agregarAlCarrito } = useAppContext();
  const [dialogoVisible, setDialogoVisible] = React.useState(false);

  const [resenas, setResenas] = React.useState([]);
  const [cargandoResenas, setCargandoResenas] = React.useState(true);

  React.useEffect(() => {
    if (!producto) {
      setResenas([]);
      return;
    }

    setCargandoResenas(true);
    const q = query(
      collection(db, "productos", producto.id, "resenas"),
      orderBy("fecha", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const lista = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));
        setResenas(lista);
        setCargandoResenas(false);
      },
      () => {
        setCargandoResenas(false);
      }
    );

    return () => unsubscribe();
  }, [producto]);

  if (!producto) return null;

  const handleAgregar = () => {
    agregarAlCarrito(producto);
    onCerrar();
  };

  return (
    <Portal>
      <Modal
        visible={!!producto}
        onDismiss={onCerrar}
        contentContainerStyle={{
          backgroundColor: tema.colors.surface,
          margin: 20,
          borderRadius: 12,
          overflow: "hidden",
          maxHeight: "90%",
        }}
      >
        <ScrollView>
          <Image
            source={{ uri: producto.imagen }}
            style={{ width: "100%", height: 250 }}
            resizeMode="cover"
          />
          <IconButton
            icon="close-circle"
            size={30}
            onPress={onCerrar}
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              backgroundColor: "rgba(0,0,0,0.5)",
            }}
            iconColor="white"
          />
          <View style={{ padding: 20, gap: 12 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text variant="headlineSmall">{producto.nombre}</Text>
              <Chip icon="tag" compact>
                {producto.categoria}
              </Chip>
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                marginVertical: 4,
              }}
            >
              <ComponenteEstrellas
                calificacion={producto.calificacion}
                size={20}
              />
              <Text variant="bodyMedium">
                ({producto.numResenas}{" "}
                {producto.numResenas === 1 ? "reseña" : "reseñas"})
              </Text>
            </View>

            <Text variant="bodyLarge">{producto.descripcion}</Text>

            <Divider style={{ marginVertical: 12 }} />
            <List.Section>
              <List.Subheader>Opiniones de Clientes</List.Subheader>
              {cargandoResenas && <ActivityIndicator style={{ margin: 16 }} />}
              {!cargandoResenas && resenas.length === 0 && (
                <Text style={{ paddingLeft: 16, fontStyle: "italic" }}>
                  Este producto aún no tiene reseñas. ¡Sé el primero!
                </Text>
              )}
              {!cargandoResenas &&
                resenas.map((resena) => (
                  <List.Item
                    key={resena.id}
                    title={resena.nombreUsuario}
                    titleStyle={{ fontWeight: "bold" }}
                    description={({ color }) => (
                      <View style={{ gap: 4 }}>
                        <ComponenteEstrellas
                          calificacion={resena.calificacion}
                          size={16}
                        />
                        <Text style={{ color, marginTop: 4 }}>
                          {resena.comentario}
                        </Text>
                      </View>
                    )}
                    descriptionNumberOfLines={10}
                    left={(props) => (
                      <Avatar.Text
                        {...props}
                        size={40}
                        label={resena.nombreUsuario
                          .charAt(0)
                          .toUpperCase()}
                      />
                    )}
                    right={(props) => (
                      <Text {...props} variant="bodySmall">
                        {new Date(resena.fecha).toLocaleDateString("es-CO")}
                      </Text>
                    )}
                    style={{ alignItems: "flex-start", marginBottom: 8 }}
                  />
                ))}
            </List.Section>

            <Text
              variant="displaySmall"
              style={{
                color: tema.colors.primary,
                fontWeight: "bold",
                textAlign: "right",
                marginTop: 16,
              }}
            >
              ${producto.precio.toLocaleString("es-CO")}
            </Text>

            <Button
              mode="outlined"
              icon="star-plus-outline"
              onPress={() => setDialogoVisible(true)}
              style={{ marginTop: 8 }}
            >
              Escribir una reseña
            </Button>
            <Button
              mode="contained"
              icon="cart-plus"
              onPress={handleAgregar}
              style={{ marginTop: 8 }}
              contentStyle={{ paddingVertical: 8 }}
            >
              Agregar al carrito
            </Button>
          </View>
        </ScrollView>

        <DialogoResena
          producto={producto}
          visible={dialogoVisible}
          onDismiss={() => setDialogoVisible(false)}
        />
      </Modal>
    </Portal>
  );
}
