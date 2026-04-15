import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DeliveryListScreen from './screens/DeliveryListScreen';
import HistoryScreen from './screens/HistoryScreen';
import DeliveryDetailScreen from './screens/DeliveryDetailScreen';
import CreateDeliveryScreen from './screens/CreateDeliveryScreen';
import StatusUpdateScreen from './screens/StatusUpdateScreen';
import LoginScreen from './screens/LoginScreen';

export type RootStackParamList = {
  Login: undefined;
  Main: undefined;
  DeliveryDetail: { deliveryId: string };
  CreateDelivery: undefined;
  StatusUpdate: { deliveryId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const MainTabs = () => (
  <Tab.Navigator screenOptions={{ headerShown: false }}>
    <Tab.Screen name="Deliveries" component={DeliveryListScreen} />
    <Tab.Screen name="History" component={HistoryScreen} />
  </Tab.Navigator>
);

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="DeliveryDetail" component={DeliveryDetailScreen} />
        <Stack.Screen name="CreateDelivery" component={CreateDeliveryScreen} />
        <Stack.Screen name="StatusUpdate" component={StatusUpdateScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
