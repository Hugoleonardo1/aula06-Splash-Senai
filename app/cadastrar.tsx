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

      <Text style={styles.login}>CPF:</Text>
      <TextInput placeholder="Insira seu CPF" style={styles.input} />

      <Text style={styles.login}>E-mail:</Text>
      <TextInput placeholder="Insira seu Email" style={styles.input} />

      <Text style={styles.senha}>SENHA:</Text>
      <TextInput placeholder="Insira sua Senha" style={styles.input} secureTextEntry />

      <Text style={styles.link} onPress={() => router.push('/login')}>
        Já tenho uma conta! Logar
      </Text>
      

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>ENTRAR</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}