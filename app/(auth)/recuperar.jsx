import * as React from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { useAppContext } from '../../src/contexto/AppContext';
import { router } from 'expo-router';

export default function PantallaRecuperar() {
  const [email, setEmail] = React.useState('');
  const [cargando, setCargando] = React.useState(false);
  const { mostrarMensaje, enviarEmailRecuperacion } = useAppContext();

  const handleRecuperar = async () => {
    const correo = email.trim();
    if (!correo) {
      mostrarMensaje('Por favor, ingresa tu correo electrónico', 'error');
      return;
    }
    setCargando(true);
    const exito = await enviarEmailRecuperacion(correo);
    setCargando(false);
    if (exito) {
      setEmail('');
      router.replace('/(auth)/login');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Text variant="displayMedium" style={styles.title}>
        Recuperar contraseña
      </Text>
      <Text variant="bodyLarge" style={styles.subtitle}>
        Ingresa tu correo y te enviaremos un enlace para restablecer tu contraseña.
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

      <Button
        mode="contained"
        contentStyle={styles.button}
        onPress={handleRecuperar}
        loading={cargando}
        disabled={cargando}
      >
        Enviar enlace
      </Button>

      <Button
        onPress={() => router.replace('/(auth)/login')}
        style={styles.linkButton}
        disabled={cargando}
      >
        Volver a Iniciar Sesión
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
    marginBottom: 16,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 10,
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
