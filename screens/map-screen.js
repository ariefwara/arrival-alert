import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MapScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Layer 0: Live Map */}
      <View style={styles.mapContainer}>
        <Text style={styles.mapText}>Map View</Text>
        <TouchableOpacity style={styles.recenterButton}>
          <Text style={styles.recenterButtonText}>Recenter</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
});

export default MapScreen;