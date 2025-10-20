import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import CustomTextInput from '../components/common/text-input';
import ToggleSwitch from '../components/common/toggle-switch';
import RingtoneSelect from '../components/alert-setup/ringtone-select';
import Button from '../components/common/button';
import { useTrip } from '../context/trip-context';

const AlarmSetupScreen = () => {
  const { state, dispatch } = useTrip();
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
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Selected Destination</Text>
        <Text style={styles.destinationText}>
          {state.destination?.name || 'No destination selected'}
        </Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Alert Type</Text>
        
        <View style={styles.radioButtonGroup}>
          <View style={styles.radioButtonRow}>
            {renderRadioButton('distance', 'Distance-based')}
          </View>
          <View style={styles.radioButtonRow}>
            {renderRadioButton('time', 'Time-based')}
          </View>
          {alertType === 'distance' && (
            <View style={styles.inputFieldContainer}>
              <CustomTextInput
                label="Radius (meters)"
                placeholder="Enter distance in meters"
                value={distanceValue}
                onChangeText={setDistanceValue}
                keyboardType="numeric"
              />
            </View>
          )}
          {alertType === 'time' && (
            <View style={styles.inputFieldContainer}>
              <CustomTextInput
                label="Time (minutes)"
                placeholder="Enter time in minutes"
                value={timeValue}
                onChangeText={setTimeValue}
                keyboardType="numeric"
              />
            </View>
          )}
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notification Settings</Text>
        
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
      
      <Button 
        title="Save Settings" 
        onPress={saveSettings}
        style={styles.saveButton}
      />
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
  section: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 20,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  destinationText: {
    fontSize: 16,
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
  },
  saveButton: {
    marginTop: 20,
  },
  radioButtonGroup: {
    flexDirection: 'column',
  },
  radioButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  inputFieldContainer: {
    marginBottom: 15,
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