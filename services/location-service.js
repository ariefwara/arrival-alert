import * as Location from 'expo-location';

// Get user's current location
export const getCurrentLocation = async () => {
  try {
    // Request location permissions
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.error('Permission to access location was denied');
      return null;
    }

    // Get current location
    let location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });
    
    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    };
  } catch (error) {
    console.error('Error getting current location:', error);
    return null;
  }
};

// Calculate distance between two points using Haversine formula
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const distance = R * c; // Distance in kilometers
  return distance;
};

// Sort locations by distance from user's current location
export const sortLocationsByDistance = (locations, userLocation) => {
  if (!userLocation) return locations;
  
  return locations.sort((a, b) => {
    const distanceA = calculateDistance(
      userLocation.latitude, 
      userLocation.longitude, 
      parseFloat(a.lat), 
      parseFloat(a.lon)
    );
    const distanceB = calculateDistance(
      userLocation.latitude, 
      userLocation.longitude, 
      parseFloat(b.lat), 
      parseFloat(b.lon)
    );
    return distanceA - distanceB;
  });
};