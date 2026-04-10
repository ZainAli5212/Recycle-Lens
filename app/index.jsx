import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('demo@recycle.app');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  const onLogin = () => {
    if (!email.trim() || !password.trim()) {
      setError('Please enter email and password.');
      return;
    }

    setError('');
    router.push('/dashboard');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recycle Smart</Text>
      <Text style={styles.subtitle}>Demo login page</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {!!error && <Text style={styles.error}>{error}</Text>}

      <TouchableOpacity style={styles.button} onPress={onLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.note}>This is only a demo screen, no real auth yet.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f1f7f1',
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#205c3b',
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 24,
    fontSize: 16,
    color: '#42634f',
  },
  input: {
    backgroundColor: '#ffffff',
    borderColor: '#c5dcc7',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 12,
  },
  error: {
    color: '#af1f2b',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#1f8f4e',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 12,
    marginTop: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  note: {
    marginTop: 16,
    color: '#456b52',
  },
});
