import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, Button, Alert, Pressable, Image } from 'react-native';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    // A validação verifica se ambos os campos estão preenchidos
    if (email.length > 0 && password.length > 0) {
      setIsFormValid(true);
    } else {
      setIsFormValid(false);
    }
  }, [email, password]);

  const handleLogin = () => {
    Alert.alert('Login', 'Login realizado com sucesso!');
  };

  const handleRegister = () => {
    Alert.alert('Registrar', 'Tela de Registro em breve!');
  };

  const handleForgotPassword = () => {
    Alert.alert('Redefinir Senha', 'Tela de redefinição de senha em breve!');
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        {/* Usando uma imagem da internet que é mais confiável */}
        <Image
          style={styles.logo}
          source={{
            uri: 'https://www.instagram.com/static/images/web/mobile_nav_type_logo.png/73574d284f7b.png',
          }}
        />
        <Text style={styles.title}>tela de login</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="seuemail@exemplo.com"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="********"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="ENTRAR"
          onPress={handleLogin}
          disabled={!isFormValid}
          color={isFormValid ? '#db3434ff' : '#bdc3c7'}
        />
      </View>

      <View style={styles.linksContainer}>
        <Pressable onPress={handleRegister}>
          <Text style={styles.link}>Registrar-se</Text>
        </Pressable>
        <Pressable onPress={handleForgotPassword}>
          <Text style={styles.link}>Redefinir a Senha</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 200, // Largura 
    height: 60, // Altura 
    resizeMode: 'contain', // Garante que a imagem se encaixe sem ser cortada
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
  },
  buttonContainer: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  },
  linksContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 20,
  },
  link: {
    color: '#3498db',
    textDecorationLine: 'underline',
    fontSize: 14,
  },
});
