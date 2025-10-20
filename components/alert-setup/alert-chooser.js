import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const AlertChooser = ({ alertType, setAlertType }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Alert Type:</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.alertButton,
            alertType === 'distance' && styles.selectedButton,
          ]}
          onPress={() => setAlertType('distance')}
        >
          <Text
            style={[
              styles.alertButtonText,
              alertType === 'distance' && styles.selectedButtonText,
            ]}
          >
            Distance Alert
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.alertButton,
            alertType === 'time' && styles.selectedButton,
          ]}
          onPress={() => setAlertType('time')}
        >
          <Text
            style={[
              styles.alertButtonText,
              alertType === 'time' && styles.selectedButtonText,
            ]}
          >
            Time Alert
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  alertButton: {
    flex: 1,
    padding: 15,
    marginHorizontal: 5,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 10,
    alignItems: 'center',
  },
  selectedButton: {
    borderColor: '#4CAF50',
    backgroundColor: '#e8f5e9',
  },
  alertButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  selectedButtonText: {
    color: '#4CAF50',
  },
});

export default AlertChooser;