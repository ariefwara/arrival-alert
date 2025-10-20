import React, { createContext, useContext, useReducer } from 'react';

// Define the initial state
const initialState = {
  tripStatus: 'Setup', // 'Setup', 'Tracking'
  destination: null,
  alertType: 'distance', // 'distance', 'time'
  alertValue: 500, // distance in meters or time in minutes
  currentLocation: null,
  distanceTraveled: 0,
  distanceRemaining: 0,
  avgSpeed: 0,
  timeTaken: 0,
  timeRemaining: 0,
};

// Define the context
const TripContext = createContext();

// Define the reducer
const tripReducer = (state, action) => {
  switch (action.type) {
    case 'SET_TRIP_STATUS':
      return { ...state, tripStatus: action.payload };
    case 'SET_DESTINATION':
      return { ...state, destination: action.payload };
    case 'SET_ALERT_TYPE':
      return { ...state, alertType: action.payload };
    case 'SET_ALERT_VALUE':
      return { ...state, alertValue: action.payload };
    case 'SET_CURRENT_LOCATION':
      return { ...state, currentLocation: action.payload };
    case 'SET_DISTANCE_TRAVELED':
      return { ...state, distanceTraveled: action.payload };
    case 'SET_DISTANCE_REMAINING':
      return { ...state, distanceRemaining: action.payload };
    case 'SET_AVG_SPEED':
      return { ...state, avgSpeed: action.payload };
    case 'SET_TIME_TAKEN':
      return { ...state, timeTaken: action.payload };
    case 'SET_TIME_REMAINING':
      return { ...state, timeRemaining: action.payload };
    case 'RESET_TRIP':
      return initialState;
    default:
      return state;
  }
};

// Provider component
export const TripContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(tripReducer, initialState);

  return (
    <TripContext.Provider value={{ state, dispatch }}>
      {children}
    </TripContext.Provider>
  );
};

// Custom hook to use the context
export const useTrip = () => {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error('useTrip must be used within a TripContextProvider');
  }
  return context;
};

export default TripContextProvider;