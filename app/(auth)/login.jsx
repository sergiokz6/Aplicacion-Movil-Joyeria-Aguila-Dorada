// app/(auth)/login.jsx
import * as React from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Image } from 'react-native';
import { TextInput, Button, Text, useTheme } from 'react-native-paper';
import { useAppContext } from '../../src/contexto/AppContext';
import { router } from 'expo-router';

export default function PantallaLogin() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const { login, mostrarMensaje } = useAppContext();
  const tema = useTheme();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      mostrarMensaje('Por favor, ingresa tu correo y contraseña', 'error');
      return;
    }
    const exito = await login(email.trim(), password);
    if (exito) {
      setEmail('');
      setPassword('');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: tema.colors.background }]}
    >
      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
      />

      <Text variant="displayMedium" style={styles.title}>Ingresar</Text>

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
        label="Contraseña"
        value={password}
        onChangeText={setPassword}
        mode="outlined"
        secureTextEntry
        style={styles.input}
      />

      <Button
        onPress={() => router.push('/(auth)/recuperar')}
        style={styles.forgotButton}
        mode="text"
      >
        ¿Olvidaste tu contraseña?
      </Button>

      <Button
        mode="contained"
        contentStyle={styles.button}
        onPress={handleLogin}
      >
        Iniciar Sesión
      </Button>

      <Button
        onPress={() => router.push('/(auth)/registro')}
        style={styles.linkButton}
      >
        ¿No tienes una cuenta? Regístrate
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
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 24,
  },
  title: { 
    textAlign: 'center',
    marginBottom: 24,
  },
  input: { 
    marginBottom: 12,
  },
  forgotButton: {
    alignItems: 'flex-end',
    marginBottom: 12,
    marginTop: -8,
  },
  button: { 
    paddingVertical: 8,
  },
  linkButton: { 
    marginTop: 12,
  },
});
