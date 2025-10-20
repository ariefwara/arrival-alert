import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { PROVIDER_DEFAULT } from 'react-native-maps';

const MapScreen = () => {
  const mapRef = useRef(null);

  const recenterMap = () => {
    // Jakarta coordinates
    mapRef.current?.animateToRegion({
      latitude: -6.2088,
      longitude: 106.8456,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    });
  };

  return (
    <View style={styles.container}>
      {/* Layer 0: Live Map */}
      <MapView
        ref={mapRef}
        style={styles.mapContainer}
        provider={PROVIDER_DEFAULT}
        initialRegion={{
          latitude: -6.2088,
          longitude: 106.8456,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      />
      <TouchableOpacity style={styles.recenterButton} onPress={recenterMap}>
        <Text style={styles.recenterButtonText}>Recenter</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapContainer: {
    flex: 1,
  },
  recenterButton: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 20,
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 1,
  },
  recenterButtonText: {
    color: '#000',
    fontWeight: 'bold',
  },
});

export default MapScreen;