import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View, Image, TouchableOpacity } from 'react-native';
import styles from './css/style';
import { router } from 'expo-router';

export default function App() {
  return (
    <View style={styles.container}>

      <Image
        source={require('../assets/sesisenai.png')}
        style={styles.logo}
      />

      <Text style={styles.login}>Insira o código de verificação: </Text>
      <TextInput placeholder="" style={styles.input} secureTextEntry />

      <Text style={styles.link} onPress={() => router.push('/login')}>
        Voltar
      </Text>
      

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Verificar</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}