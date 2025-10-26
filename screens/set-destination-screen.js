import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import CustomTextInput from '../components/common/text-input';
import { useTrip } from '../context/trip-context';
import { useOverlay } from '../context/overlay-context';
import { getCurrentLocation, sortLocationsByDistance } from '../services/location-service';

const SetDestinationScreen = () => {
  const { dispatch } = useTrip();
  const { goToView } = useOverlay();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  
  // Mock saved destinations data
  const savedDestinations = [
    { id: '1', name: 'Home', address: '123 Main St' },
    { id: '2', name: 'Work', address: '456 Office Ave' },
    { id: '3', name: 'Gym', address: '789 Fitness Dr' },
  ];

  // Get user's current location when the component mounts
  useEffect(() => {
    const fetchUserLocation = async () => {
      const location = await getCurrentLocation();
      if (location) {
        setUserLocation(location);
      }
    };

    fetchUserLocation();
  }, []);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    
    if (query.trim() === '') {
      setShowSearchResults(false);
      return;
    }
    
    try {
      // Use OpenStreetMap Nominatim API for destination search
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=10`
      );
      const data = await response.json();
      
      // Transform the results to match our expected format
      const formattedResults = data.map((item, index) => ({
        id: `osm-${index}`,
        name: item.display_name,
        address: item.address?.road || item.address?.suburb || item.address?.city || item.display_name,
        lat: parseFloat(item.lat),
        lon: parseFloat(item.lon),
      }));
      
      // Sort results by distance if we have the user's location
      let sortedResults = formattedResults;
      if (userLocation) {
        sortedResults = sortLocationsByDistance(formattedResults, userLocation);
      }
      
      setSearchResults(sortedResults);
      setShowSearchResults(true);
    } catch (error) {
      console.error('Error searching for destinations:', error);
      // Fallback to mock results if API fails
      setSearchResults([
        { id: 's1', name: `${query} Central Station`, address: '100 Transit Hub' },
        { id: 's2', name: `${query} Downtown`, address: '200 Business District' },
        { id: 's3', name: `${query} Mall`, address: '300 Shopping Center' },
      ]);
      setShowSearchResults(true);
    }
  };

  const selectDestination = (destination) => {
    dispatch({ 
      type: 'SET_DESTINATION', 
      payload: destination 
    });
    // Automatically navigate to alarm setup screen after selecting destination
    goToView('alarm-setup');
  };

  const renderDestination = ({ item }) => (
    <TouchableOpacity 
      style={styles.destinationItem} 
      onPress={() => selectDestination(item)}
    >
      <Text style={styles.destinationName}>{item.name}</Text>
      <Text style={styles.destinationAddress}>{item.address}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Set Destination</Text>
      
      <CustomTextInput
        label="Search destination"
        placeholder="Enter destination"
        value={searchQuery}
        onChangeText={handleSearch}
      />
      
      <View style={styles.listContainer}>
        <FlatList
          data={showSearchResults ? searchResults : savedDestinations}
          keyExtractor={(item) => item.id}
          renderItem={renderDestination}
          ListHeaderComponent={
            showSearchResults ? (
              <Text style={styles.listHeader}>Search Results:</Text>
            ) : (
              <Text style={styles.listHeader}>Saved Destinations:</Text>
            )
          }
        />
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
  listContainer: {
    flex: 1,
    marginTop: 10,
  },
  listHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  destinationItem: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  destinationName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  destinationAddress: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
});

export default SetDestinationScreen;