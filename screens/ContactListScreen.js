// screens/ContactListScreen.js
import React, { useState } from 'react';
import { Text, FlatList, TouchableOpacity, StyleSheet, View, Linking } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import ActionModal from './ActionModal';

const ContactAvatar = ({ name }) => {
  const initial = name ? name[0].toUpperCase() : '?';
  return (
    <View style={styles.avatar}>
      <Text style={styles.avatarText}>{initial}</Text>
    </View>
  );
};

export default function ContactListScreen({ navigation, contacts }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);

  const handleContactPress = (contact) => {
    setSelectedContact(contact);
    setModalVisible(true);
  };

  const modalActions = selectedContact ? [
    {
      text: 'Llamar',
      icon: 'call',
      iconColor: '#4CAF50',
      onPress: () => {
        Linking.openURL(`tel:${selectedContact.phone}`);
        setModalVisible(false);
      },
    },
    {
      text: 'Ver Detalles',
      icon: 'visibility',
      iconColor: '#9575CD',
      onPress: () => {
        navigation.navigate('ContactDetail', { contactId: selectedContact.id });
        setModalVisible(false);
      },
    }
  ].filter(action => !(action.text === 'Llamar' && (!selectedContact.phone || selectedContact.phone.trim().length === 0)))
  : [];

  return (
    <View style={styles.container}>
      {contacts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No tienes contactos.</Text>
          <Text style={styles.emptySubText}>¡Añade uno nuevo con el botón +!</Text>
        </View>
      ) : (
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleContactPress(item)}>
              <View style={styles.item}>
                <ContactAvatar name={item.name} />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemText}>{item.name}</Text>
                  <Text style={styles.itemSubText}>{item.phone || item.email}</Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color="#BDBDBD" />
              </View>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* --- ESTA ES LA CORRECCIÓN CLAVE --- */}
      {/* El botón solo se muestra si el modal NO está visible */}
      {!modalVisible && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation.navigate('AddContact')}
        >
          <Text style={styles.fabIcon}>+</Text>
        </TouchableOpacity>
      )}
      
      {selectedContact && (
        <ActionModal
          isVisible={modalVisible}
          title={selectedContact.name}
          onClose={() => setModalVisible(false)}
          actions={modalActions}
        />
      )}
    </View>
  );
}

// Los estilos no cambian
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E57373',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  itemInfo: {
    flex: 1,
  },
  itemText: {
    fontSize: 18,
    color: '#424242',
    fontWeight: '500',
  },
  itemSubText: {
    fontSize: 14,
    color: '#9E9E9E',
  },
  fab: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#9575CD',
    alignItems: 'center',
    justifyContent: 'center',
    right: 30,
    bottom: 30,
    elevation: 8,
  },
  fabIcon: {
    fontSize: 30,
    color: 'white',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#757575',
  },
  emptySubText: {
    fontSize: 16,
    color: '#BDBDBD',
    marginTop: 8,
  }
});