// screens/ActionModal.js
import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function ActionModal({ isVisible, title, onClose, actions }) {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          {/* Este segundo Touchable evita que el modal se cierre al tocarlo por dentro */}
          <TouchableWithoutFeedback>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>{title}</Text>
              {actions.map((action, index) => (
                <TouchableOpacity key={index} style={styles.actionButton} onPress={action.onPress}>
                  <MaterialIcons name={action.icon} size={24} color={action.iconColor || '#424242'} />
                  <Text style={[styles.actionText, { color: action.textColor || '#424242' }]}>{action.text}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={[styles.actionButton, styles.cancelButton]} onPress={onClose}>
                 <MaterialIcons name="close" size={24} color="#757575" />
                <Text style={[styles.actionText, { color: '#757575' }]}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  // El overlay ocupa toda la pantalla y empuja el contenido hacia abajo
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  // Este es el contenedor visible del modal
  modalContainer: {
    backgroundColor: '#FEF6F6',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 10,
    // Aumentamos el padding inferior para crear un espacio seguro manualmente
    paddingBottom: 35, 
    alignItems: 'stretch',
  },
  modalTitle: {
    paddingVertical: 20,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#424242',
    borderBottomWidth: 1,
    borderBottomColor: '#F0E4E4',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E4E4',
  },
  cancelButton: {
    borderBottomWidth: 0,
  },
  actionText: {
    marginLeft: 15,
    fontSize: 18,
    fontWeight: '500',
  },
});