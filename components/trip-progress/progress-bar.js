import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

const ProgressBar = ({ totalDistance, distanceTraveled, style }) => {
  // Calculate percentage completed
  const percentage = totalDistance > 0 ? (distanceTraveled / totalDistance) * 100 : 0;
  
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>Journey Progress</Text>
      <View style={styles.progressContainer}>
        <View style={[styles.progressFill, { width: `${percentage}%` }]} />
      </View>
      <View style={styles.labelsContainer}>
        <Text style={styles.label}>Start</Text>
        <Text style={styles.label}>Current</Text>
        <Text style={styles.label}>Destination</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  label: {
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 5,
  },
  progressContainer: {
    height: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 5,
  },
  labelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
});

export default ProgressBar;