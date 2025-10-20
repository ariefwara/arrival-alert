import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ProgressBar from '../components/trip-progress/progress-bar';
import Button from '../components/common/button';
import { useTrip } from '../context/trip-context';

const ActiveTripScreen = () => {
  const { state, dispatch } = useTrip();

  const endTrip = () => {
    dispatch({ type: 'SET_TRIP_STATUS', payload: 'Setup' });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Active Trip</Text>
      
      {/* Progress visualization */}
      <View style={styles.progressContainer}>
        <View style={styles.progressRow}>
          <View style={styles.point}>
            <Text style={styles.pointText}>Start</Text>
          </View>
          <View style={styles.line} />
          <View style={styles.point}>
            <Text style={styles.pointText}>Current</Text>
          </View>
          <View style={styles.line} />
          <View style={styles.point}>
            <Text style={styles.pointText}>End</Text>
          </View>
        </View>
        
        <ProgressBar 
          totalDistance={10000} // Example total distance
          distanceTraveled={5000} // Example distance traveled
        />
      </View>
      
      {/* Trip Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>KM Taken:</Text>
          <Text style={styles.statValue}>{state.distanceTraveled ? (state.distanceTraveled / 1000).toFixed(2) : '0.00'} km</Text>
        </View>
        
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>KM Remaining:</Text>
          <Text style={styles.statValue}>{state.distanceRemaining ? (state.distanceRemaining / 1000).toFixed(2) : '0.00'} km</Text>
        </View>
        
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Avg KM/h:</Text>
          <Text style={styles.statValue}>{state.avgSpeed || '0.0'}</Text>
        </View>
        
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Time Taken:</Text>
          <Text style={styles.statValue}>{state.timeTaken || '0'} min</Text>
        </View>
        
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Time Remaining:</Text>
          <Text style={styles.statValue}>{state.timeRemaining || '0'} min</Text>
        </View>
      </View>
      
      <Button 
        title="End Trip" 
        onPress={endTrip}
        style={styles.endButton}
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
  progressContainer: {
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
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  point: {
    alignItems: 'center',
    flex: 1,
  },
  pointText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: '#ccc',
    marginHorizontal: 2,
  },
  statsContainer: {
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
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  statLabel: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  statValue: {
    fontSize: 16,
  },
  endButton: {
    marginTop: 20,
    backgroundColor: '#f44336',
  },
});

export default ActiveTripScreen;