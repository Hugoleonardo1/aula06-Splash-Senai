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

            <Text style={styles.login}>Insira o seu CPF</Text>
            <TextInput placeholder="CPF aqui" style={styles.input} />

            <Text style={styles.senha}>Insira seu Email:</Text>
            <TextInput placeholder="exemplo123@gmail.com" style={styles.input} />

            <Text style={styles.link} onPress={() => router.push('/esqueciSenha')}>
                esqueci a senha
            </Text>

            <Text style={styles.link}>Voltar</Text>


            <TouchableOpacity
                style={styles.button}
                onPress={() => router.push('/verificacaoSenha')}
            >
                <Text style={styles.buttonText}>ENTRAR</Text>
            </TouchableOpacity>

            <StatusBar style="auto" />
        </View>
    );
}