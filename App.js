// App.js
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import ContactListScreen from './screens/ContactListScreen';
import AddContactScreen from './screens/AddContactScreen';
import ContactDetailScreen from './screens/ContactDetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [contacts, setContacts] = useState([
    { id: '1', name: 'Juan Perez', phone: '555-123-8157', email: 'juan@example.com' },
    { id: '2', name: 'Maria Garcia', phone: '555-123-8157', email: 'maria@example.com' },
  ]);

  const handleAddContact = (newContact) => {
    setContacts(current => [...current, { id: Math.random().toString(), ...newContact }]);
  };

  const handleEditContact = (updatedContact) => {
    setContacts(current => current.map(c => (c.id === updatedContact.id ? updatedContact : c)));
  };

  const handleDeleteContact = (id) => {
    setContacts(current => current.filter(c => c.id !== id));
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        {/* CORRECCIÓN DE ESTILO: screenOptions aplica el tema a todas las pantallas */}
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#E57373', // Rosa fuerte
            },
            headerTintColor: '#FFFFFF', // Texto blanco
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            contentStyle: {
              backgroundColor: '#FEF6F6', // Fondo rosa claro para todas las pantallas
            }
          }}
        >
          <Stack.Screen name="ContactList" options={{ title: 'Mis Contactos' }}>
            {(props) => <ContactListScreen {...props} contacts={contacts} />}
          </Stack.Screen>
          <Stack.Screen name="AddContact" options={{ title: 'Añadir Contacto' }}>
            {(props) => <AddContactScreen {...props} onAddContact={handleAddContact} />}
          </Stack.Screen>
          <Stack.Screen name="ContactDetail" options={{ title: 'Detalle del Contacto' }}>
            {(props) => (
              <ContactDetailScreen
                {...props}
                contacts={contacts}
                onDelete={handleDeleteContact}
                onEdit={handleEditContact}
              />
            )}
          </Stack.Screen>
          {/* La pantalla de edición NO debe estar aquí, ya que es un modal */}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}