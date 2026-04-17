import React, { useState } from 'react';
import {
  ScrollView,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');

  const handleRegister = () => {
    if (!email.trim() || !password.trim() || !fullName.trim() || !username.trim()) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    Alert.alert('Success', 'Registration completed');
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.logo}>Instagram</Text>
        <Text style={styles.subtitle}>Create a new account</Text>

        <TextInput
          placeholder="Mobile number or email"
          placeholderTextColor="#8e8e8e"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Full name"
          placeholderTextColor="#8e8e8e"
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
        />

        <TextInput
          placeholder="Username"
          placeholderTextColor="#8e8e8e"
          style={styles.input}
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#8e8e8e"
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>Already have an account? Log in</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  logo: {
    fontSize: 38,
    fontWeight: '700',
    textAlign: 'center',
    color: '#111',
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    color: '#777',
    marginBottom: 30,
    fontSize: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#dbdbdb',
    backgroundColor: '#fafafa',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: 14,
    color: '#111',
  },
  button: {
    backgroundColor: '#0095f6',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  link: {
    textAlign: 'center',
    color: '#0095f6',
    marginTop: 22,
    fontWeight: '600',
  },
});