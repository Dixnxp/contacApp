// screens/EditContactScreen.js
import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // Importa SafeAreaView

export default function EditContactScreen({ route, navigation, onEditContact }) {
    const { contact } = route.params;

    const [name, setName] = useState(contact.name);
    const [phone, setPhone] = useState(contact.phone);
    const [email, setEmail] = useState(contact.email);

    const handleUpdate = () => {
        const updatedContact = { ...contact, name, phone, email };
        onEditContact(updatedContact);
        navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.safeAreaContainer} edges={['left', 'right', 'bottom']}>
          <View style={styles.container}>
              <Text style={styles.label}>Nombre</Text>
              <TextInput
                  placeholder="Nombre del contacto"
                  placeholderTextColor="#9E9E9E"
                  value={name}
                  onChangeText={setName}
                  style={styles.input}
              />
              <Text style={styles.label}>Teléfono</Text>
              <TextInput
                  placeholder="Teléfono del contacto"
                  placeholderTextColor="#9E9E9E"
                  value={phone}
                  onChangeText={setPhone}
                  style={styles.input}
                  keyboardType="phone-pad"
              />
              <Text style={styles.label}>Email</Text>
              <TextInput
                  placeholder="Email del contacto"
                  placeholderTextColor="#9E9E9E"
                  value={email}
                  onChangeText={setEmail}
                  style={styles.input}
                  keyboardType="email-address"
              />
              <Button
                  title="Actualizar Contacto"
                  onPress={handleUpdate}
                  color="#2196F3" // Color de acento azul para actualizar
              />
          </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: '#333333', // Fondo oscuro principal
  },
    container: {
        flex: 1,
        padding: 20,
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
        color: '#E0E0E0',
    },
    input: {
        borderWidth: 1,
        borderColor: '#616161',
        backgroundColor: '#424242',
        color: '#FFFFFF',
        padding: 10,
        marginBottom: 15,
        borderRadius: 5,
    },
});