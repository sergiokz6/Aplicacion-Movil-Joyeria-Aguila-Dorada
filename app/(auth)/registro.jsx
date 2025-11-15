import * as React from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { useAppContext } from '../../src/contexto/AppContext';
import { router } from 'expo-router';

export default function PantallaRegistro() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [cargando, setCargando] = React.useState(false);
  const { registro, mostrarMensaje } = useAppContext();

  const handleRegistro = async () => {
    const correo = email.trim();
    const clave = password.trim();

    if (!correo || !clave) {
      mostrarMensaje('Por favor, completa todos los campos', 'error');
      return;
    }

    if (clave.length < 6) {
      mostrarMensaje('La contraseña debe tener al menos 6 caracteres', 'error');
      return;
    }

    setCargando(true);
    const exito = await registro(correo, clave);
    setCargando(false);

    if (exito) {
      setEmail('');
      setPassword('');
      router.replace('/(tabs)');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Text variant="displayMedium" style={styles.title}>
        Crear Cuenta
      </Text>

      <TextInput
        label="Correo Electrónico"
        value={email}
        onChangeText={setEmail}
        mode="outlined"
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        label="Contraseña (mín. 6 caracteres)"
        value={password}
        onChangeText={setPassword}
        mode="outlined"
        secureTextEntry
        style={styles.input}
      />

      <Button
        mode="contained"
        contentStyle={styles.button}
        onPress={handleRegistro}
        loading={cargando}
        disabled={cargando}
      >
        Registrarse
      </Button>

      <Button
        onPress={() => router.replace('/(auth)/login')}
        style={styles.linkButton}
        disabled={cargando}
      >
        ¿Ya tienes una cuenta? Ingresa
      </Button>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: { 
    textAlign: 'center',
    marginBottom: 24,
  },
  input: { 
    marginBottom: 12,
  },
  button: { 
    paddingVertical: 8,
  },
  linkButton: { 
    marginTop: 12,
  },
});
