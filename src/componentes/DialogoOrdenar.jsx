// src/componentes/DialogoOrdenar.jsx
// NOTA: Nuevo componente que muestra un diálogo con opciones para ordenar la lista de productos.

import * as React from "react";
import { View } from "react-native";
import { Portal, Dialog, Button, RadioButton, Text } from "react-native-paper";
import { useAppContext } from "../contexto/AppContext";

export default function DialogoOrdenar({ visible, onDismiss }) {
  const { ordenamiento, setOrdenamiento } = useAppContext();
  const [valorTemporal, setValorTemporal] = React.useState(ordenamiento);

  const aplicar = () => {
    setOrdenamiento(valorTemporal);
    onDismiss();
  };

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onDismiss}>
        <Dialog.Title>Ordenar productos por</Dialog.Title>
        <Dialog.Content>
          <RadioButton.Group onValueChange={newValue => setValorTemporal(newValue)} value={valorTemporal}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <RadioButton value="defecto" />
              <Text>Relevancia</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <RadioButton value="precio_asc" />
              <Text>Precio: de menor a mayor</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <RadioButton value="precio_desc" />
              <Text>Precio: de mayor a menor</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <RadioButton value="calificacion_desc" />
              <Text>Mejor calificados</Text>
            </View>
          </RadioButton.Group>
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={onDismiss}>Cancelar</Button>
          <Button onPress={aplicar} mode="contained">Aplicar</Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}