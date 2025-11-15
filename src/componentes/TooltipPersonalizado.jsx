// src/componentes/TooltipPersonalizado.jsx
import * as React from "react";
import { View, TouchableOpacity } from "react-native";
import { Portal, Surface, Text } from "react-native-paper";

export default function TooltipPersonalizado({ contenido, children }) {
  const [visible, setVisible] = React.useState(false);

  return (
    <View>
      <TouchableOpacity
        onLongPress={() => setVisible(true)}
        onPressOut={() => setVisible(false)}
        delayLongPress={350}
      >
        {children}
      </TouchableOpacity>

      <Portal>
        {visible && (
          <Surface style={{ position: "absolute", right: 16, top: 70, padding: 8, borderRadius: 8, elevation: 4 }}>
            <Text>{contenido}</Text>
          </Surface>
        )}
      </Portal>
    </View>
  );
}
