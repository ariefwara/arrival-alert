import { createStackNavigator } from '@react-navigation/stack';
import MapScreen from '../screens/map-screen';
import FavoritesScreen from '../screens/favorites-screen';
import SettingsScreen from '../screens/settings-screen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Map">
      <Stack.Screen name="Map" component={MapScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Favorites" component={FavoritesScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}