// screens/AddContactScreen.js
import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InfoModal from './InfoModal'; // 1. Importamos el nuevo modal

export default function AddContactScreen({ navigation, onAddContact }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  // 2. Estado para controlar la visibilidad del modal
  const [modalVisible, setModalVisible] = useState(false);

  const handleSave = () => {
    if (!name.trim()) { // Usamos trim() para evitar espacios en blanco
      setModalVisible(true); // 3. Mostramos el modal en lugar del alert
      return;
    }
    onAddContact({ name, phone, email });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <View style={styles.form}>
        <Text style={styles.label}>Nombre</Text>
        <TextInput
          placeholder="Nombre del contacto"
          placeholderTextColor="#BDBDBD"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        <Text style={styles.label}>Teléfono</Text>
        <TextInput
          placeholder="Teléfono del contacto"
          placeholderTextColor="#BDBDBD"
          value={phone}
          onChangeText={setPhone}
          style={styles.input}
          keyboardType="phone-pad"
        />
        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Email del contacto"
          placeholderTextColor="#BDBDBD"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
        />
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Guardar Contacto</Text>
        </TouchableOpacity>
      </View>

      {/* 4. Añadimos el componente del modal al final */}
      <InfoModal
        isVisible={modalVisible}
        title="Campo Requerido"
        message="Por favor, ingresa un nombre para el contacto."
        onClose={() => setModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  form: { padding: 20 },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: '#424242',
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    color: '#424242',
    padding: 12,
    marginBottom: 20,
    borderRadius: 8,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#9575CD',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  }
});