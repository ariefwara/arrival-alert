import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Animated } from 'react-native';
import { useTrip } from '../context/trip-context';
import SetDestinationScreen from '../screens/set-destination-screen';
import AlarmSetupScreen from '../screens/alarm-setup-screen';
import ActiveTripScreen from '../screens/active-trip-screen';

const OverlayPanel = () => {
  const { state } = useTrip();
  const [currentView, setCurrentView] = useState('set-destination'); // Default view
  const [isExpanded, setIsExpanded] = useState(false);
  
  const maxHeight = Dimensions.get('window').height * 0.8; // 80% when expanded
  const collapsedHeight = Dimensions.get('window').height * 0.25; // 25% when collapsed
  
  const heightAnim = React.useRef(new Animated.Value(collapsedHeight)).current;
  
  // Update current view based on trip status
  useEffect(() => {
    if (state.tripStatus === 'Tracking') {
      setCurrentView('active-trip');
    } else {
      // Keep set-destination or alarm-setup as current view
      if (!['set-destination', 'alarm-setup'].includes(currentView)) {
        setCurrentView('set-destination');
      }
    }
  }, [state.tripStatus]);

  const toggleExpand = () => {
    const newHeight = isExpanded ? collapsedHeight : maxHeight;
    setIsExpanded(!isExpanded);
    
    Animated.timing(heightAnim, {
      toValue: newHeight,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const screenMap = {
    'set-destination': <SetDestinationScreen />,
    'alarm-setup': <AlarmSetupScreen />,
    'active-trip': <ActiveTripScreen />,
  };

  const renderCurrentView = () => {
    return screenMap[currentView] || <SetDestinationScreen />;
  };

  return (
    <Animated.View style={[styles.container, { height: heightAnim }]}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.dragHandle} />
          <TouchableOpacity style={styles.expandButton} onPress={toggleExpand}>
            <Text style={styles.expandButtonText}>
              {isExpanded ? '▲ Collapse' : '▼ Expand'}
            </Text>
          </TouchableOpacity>
        </View>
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
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    right: 8,
    backgroundColor: 'white',
    borderRadius: 42,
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
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#ccc',
    borderRadius: 2,
    alignSelf: 'center',
  },
  expandButton: {
    padding: 5,
  },
  expandButtonText: {
    fontSize: 14,
    color: '#666',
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