import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import PatientDashboard from '../screens/PatientDashboard';

const Tab = createBottomTabNavigator();

export function AppNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarStyle: { backgroundColor: '#fff', borderTopWidth: 0, elevation: 10 } }}>
      <Tab.Screen name="Home" component={PatientDashboard} options={{ tabBarIcon: () => <Text>🏠</Text> }} />
      <Tab.Screen name="Appointments" component={Placeholder} options={{ tabBarIcon: () => <Text>📅</Text> }} />
      <Tab.Screen name="Chat" component={Placeholder} options={{ tabBarIcon: () => <Text>💬</Text> }} />
      <Tab.Screen name="Profile" component={Placeholder} options={{ tabBarIcon: () => <Text>👤</Text> }} />
    </Tab.Navigator>
  );
}