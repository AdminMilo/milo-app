import { Link } from 'expo-router';
import { Text, View } from 'react-native';
export default function Home() {
  return (
    <View style={{ flex: 1, alignItems:'center', justifyContent:'center', gap:12 }}>
      <Text>MILO App</Text>
      <Link href="/signin">Ir a Iniciar sesión</Link>
    </View>
  );
}
