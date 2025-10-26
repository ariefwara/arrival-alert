import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import CustomTextInput from '../components/common/text-input';
import ToggleSwitch from '../components/common/toggle-switch';
import RingtoneSelect from '../components/alert-setup/ringtone-select';
import Button from '../components/common/button';
import { useTrip } from '../context/trip-context';
import { useOverlay } from '../context/overlay-context';

const AlarmSetupScreen = () => {
  const { state, dispatch } = useTrip();
  const { goToView } = useOverlay();
  const [alertType, setAlertType] = useState(state.alertType || 'distance');
  const [distanceValue, setDistanceValue] = useState(state.alertValue?.toString() || '500');
  const [timeValue, setTimeValue] = useState(state.alertValue?.toString() || '5');
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [selectedRingtone, setSelectedRingtone] = useState('Default');

  const saveSettings = () => {
    const value = alertType === 'distance' ? parseInt(distanceValue) : parseInt(timeValue);
    
    dispatch({ type: 'SET_ALERT_TYPE', payload: alertType });
    dispatch({ type: 'SET_ALERT_VALUE', payload: value });
    
    // Additional settings would be saved to context or storage
    console.log('Settings saved:', { alertType, value, vibrationEnabled, selectedRingtone });
  };

  const renderRadioButton = (value, label) => (
    <TouchableOpacity 
      style={styles.radioButtonContainer}
      onPress={() => setAlertType(value)}
    >
      <View style={styles.radioButton}>
        {alertType === value && <View style={styles.radioButtonInner} />}
      </View>
      <Text style={styles.radioButtonLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alarm Setup</Text>
      
      <View style={styles.contentContainer}>
        <Text style={styles.destinationLabel}>Selected Destination</Text>
        <Text style={styles.destinationText}>
          {state.destination?.name || 'No destination selected'}
        </Text>
        
        <Text style={styles.label}>Alert Type</Text>
        
        <View style={styles.radioButtonRow}>
          {renderRadioButton('distance', 'Distance-based')}
          {renderRadioButton('time', 'Time-based')}
        </View>
        
        {alertType === 'distance' ? (
          <CustomTextInput
            label="Radius (meters)"
            placeholder="Enter distance in meters"
            value={distanceValue}
            onChangeText={setDistanceValue}
            keyboardType="numeric"
          />
        ) : (
          <CustomTextInput
            label="Time (minutes)"
            placeholder="Enter time in minutes"
            value={timeValue}
            onChangeText={setTimeValue}
            keyboardType="numeric"
          />
        )}
        
        <Text style={styles.label}>Notification Settings</Text>
        
        <RingtoneSelect 
          selectedRingtone={selectedRingtone}
          onRingtoneSelect={setSelectedRingtone}
        />
        
        <ToggleSwitch
          label="Vibration"
          value={vibrationEnabled}
          onValueChange={setVibrationEnabled}
        />
      </View>
      
      <View style={styles.buttonRow}>
        <TouchableOpacity 
          style={[styles.button, styles.navigationButton, { flex: 1 }]}
          onPress={() => goToView('set-destination')}
        >
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.actionButton, { flex: 2 }]}
          onPress={() => {
            // Save settings and start trip
            saveSettings();
            dispatch({ type: 'SET_TRIP_STATUS', payload: 'Tracking' });
          }}
        >
          <Text style={styles.buttonText}>Start</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.saveButton, { flex: 0.5 }]}
          onPress={saveSettings}
        >
          <MaterialIcons name="bookmark" size={24} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  contentContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  destinationLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  destinationText: {
    fontSize: 16,
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },
  navigationButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
  },
  actionButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
  },
  saveButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    minWidth: 20,
  },
  buttonText: {
    color: '#333333',
    fontSize: 16,
    fontWeight: 'bold',
  },
  radioButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    justifyContent: 'space-around',
  },
  radioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioButtonInner: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#4CAF50',
  },
  radioButtonLabel: {
    fontSize: 16,
    color: '#333',
  },
});

export default AlarmSetupScreen;