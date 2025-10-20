import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AppNavigator from './navigation/app-navigator';
import TripContextProvider from './context/trip-context';

const Stack = createStackNavigator();

export default function App() {
  return (
    <TripContextProvider>
      <NavigationContainer>
        <View style={{ flex: 1 }}>
          <AppNavigator />
          <StatusBar style="auto" />
        </View>
      </NavigationContainer>
    </TripContextProvider>
  );
}
