import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useTrip } from '../context/trip-context';
import SetDestinationScreen from '../screens/set-destination-screen';
import AlarmSetupScreen from '../screens/alarm-setup-screen';
import ActiveTripScreen from '../screens/active-trip-screen';

const OverlayPanel = () => {
  const { state } = useTrip();
  const [currentView, setCurrentView] = useState('set-destination'); // Default view

  // Update current view based on trip status
  React.useEffect(() => {
    if (state.tripStatus === 'Tracking') {
      setCurrentView('active-trip');
    } else {
      // Keep set-destination or alarm-setup as current view
      if (!['set-destination', 'alarm-setup'].includes(currentView)) {
        setCurrentView('set-destination');
      }
    }
  }, [state.tripStatus]);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'set-destination':
        return <SetDestinationScreen />;
      case 'alarm-setup':
        return <AlarmSetupScreen />;
      case 'active-trip':
        return <ActiveTripScreen />;
      default:
        return <SetDestinationScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, currentView === 'set-destination' && styles.activeTab]}
            onPress={() => setCurrentView('set-destination')}
          >
            <Text style={[styles.tabText, currentView === 'set-destination' && styles.activeTabText]}>
              Destination
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, currentView === 'alarm-setup' && styles.activeTab]}
            onPress={() => setCurrentView('alarm-setup')}
          >
            <Text style={[styles.tabText, currentView === 'alarm-setup' && styles.activeTabText]}>
              Alarm Setup
            </Text>
          </TouchableOpacity>
          {state.tripStatus === 'Tracking' && (
            <TouchableOpacity 
              style={[styles.tab, currentView === 'active-trip' && styles.activeTab]}
              onPress={() => setCurrentView('active-trip')}
            >
              <Text style={[styles.tabText, currentView === 'active-trip' && styles.activeTabText]}>
                Active Trip
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      
      <View style={styles.content}>
        {renderCurrentView()}
      </View>
    </View>
  );
};

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.6, // 60% of screen height
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -12,
    },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    zIndex: 10,
  },
  header: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  tab: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#4CAF50',
  },
  tabText: {
    fontSize: 14,
    color: '#999',
  },
  activeTabText: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
});

export default OverlayPanel;