import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTrip } from '../context/trip-context';

const MapScreen = () => {
  const { state, dispatch } = useTrip();

  const startTrip = () => {
    dispatch({ type: 'SET_TRIP_STATUS', payload: 'Tracking' });
  };

  const endTrip = () => {
    dispatch({ type: 'SET_TRIP_STATUS', payload: 'Setup' });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Layer 0: Live Map */}
      <View style={styles.mapContainer}>
        <Text style={styles.mapText}>Map View</Text>
        <TouchableOpacity style={styles.recenterButton}>
          <Text style={styles.recenterButtonText}>Recenter</Text>
        </TouchableOpacity>
      </View>

      {/* Layer 1: Control Panel */}
      <View style={styles.controlPanel}>
        {state.tripStatus === 'Setup' ? (
          <View style={styles.setupMode}>
            <Text style={styles.title}>Set up your trip</Text>
            <Text>Destination: {state.destination?.name || 'Not set'}</Text>
            <Text>Alert Type: {state.alertType}</Text>
            <Text>Alert Value: {state.alertValue}</Text>
            <TouchableOpacity style={styles.startButton} onPress={startTrip}>
              <Text style={styles.buttonText}>Start Trip</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.trackingMode}>
            <Text style={styles.title}>Tracking Mode</Text>
            <Text>KM Remaining: {state.distanceRemaining}</Text>
            <Text>Avg Speed: {state.avgSpeed}</Text>
            <Text>Time Taken: {state.timeTaken}</Text>
            <TouchableOpacity style={styles.endButton} onPress={endTrip}>
              <Text style={styles.buttonText}>End Trip</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  mapContainer: {
    flex: 1,
    backgroundColor: '#87CEEB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  recenterButton: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 20,
    marginTop: 20,
  },
  recenterButtonText: {
    color: '#000',
    fontWeight: 'bold',
  },
  controlPanel: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  setupMode: {
    padding: 10,
  },
  trackingMode: {
    padding: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  startButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  endButton: {
    backgroundColor: '#f44336',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MapScreen;