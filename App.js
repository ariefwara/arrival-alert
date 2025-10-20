import React from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import MapScreen from './screens/map-screen';
import OverlayPanel from './components/overlay-panel';
import TripContextProvider from './context/trip-context';

const App = () => {
  return (
    <TripContextProvider>
      <View style={styles.container}>
        {/* Layer 0: Always visible map */}
        <MapScreen />
        
        {/* Layer 1: Overlay panel with navigation */}
        <OverlayPanel />
        <StatusBar style="auto" />
      </View>
    </TripContextProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;