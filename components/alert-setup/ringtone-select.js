import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, FlatList } from 'react-native';

const RingtoneSelect = ({ selectedRingtone, onRingtoneSelect }) => {
  const [modalVisible, setModalVisible] = useState(false);
  
  const ringtones = [
    { id: '1', name: 'Default' },
    { id: '2', name: 'Bell' },
    { id: '3', name: 'Chime' },
    { id: '4', name: 'Tone' },
    { id: '5', name: 'Whistle' },
  ];

  const renderRingtone = ({ item }) => (
    <TouchableOpacity
      style={styles.ringtoneItem}
      onPress={() => {
        onRingtoneSelect(item.name);
        setModalVisible(false);
      }}
    >
      <Text style={styles.ringtoneText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.selectButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.selectButtonText}>
          Ringtone: {selectedRingtone || 'Default'}
        </Text>
      </TouchableOpacity>
      
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Ringtone</Text>
            <FlatList
              data={ringtones}
              keyExtractor={(item) => item.id}
              renderItem={renderRingtone}
              style={styles.ringtoneList}
            />
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  selectButton: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selectButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  ringtoneList: {
    width: '100%',
    maxHeight: 200,
  },
  ringtoneItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  ringtoneText: {
    fontSize: 16,
  },
  closeButton: {
    marginTop: 15,
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 5,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default RingtoneSelect;