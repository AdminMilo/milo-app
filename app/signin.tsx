import { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { Link, router } from 'expo-router';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import Constants from 'expo-constants';

const firebaseConfig = Constants.expoConfig?.extra?.firebaseWebConfig || {};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async () => {
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace('/');
    } catch (e:any) {
      setError(e.message);
    }
  };

  return (
    <View style={{ padding: 24, gap: 12 }}>
      <Text>Inicia sesión</Text>
      <TextInput placeholder="Email" autoCapitalize="none" value={email} onChangeText={setEmail} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      {error && <Text>{error}</Text>}
      <Button title="Entrar" onPress={handleSignIn} />
      <Link href="/">Volver</Link>
    </View>
  );
}
