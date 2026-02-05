 import { useColorScheme } from 'react-native';
 import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
 import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
 import Home from '../screens/Home';
 import Leaderboard from '../screens/Leaderboard';
 import Friend from '../screens/Friend';
 import Collection from '../screens/Collection';
 import Profile from '../screens/Profile';
 import { Ionicons } from '@expo/vector-icons';
 
 export type RootStackParamList = {
   Home: undefined;
   Leaderboard: undefined;
   Friend: undefined;
   Collection: undefined;
   Profile: undefined;
 };
 
 const Tab = createBottomTabNavigator<RootStackParamList>();
 
 export default function RootNavigator() {
   const isDarkMode = useColorScheme() === 'dark';
 
   return (
     <NavigationContainer theme={isDarkMode ? DarkTheme : DefaultTheme}>
      <Tab.Navigator id="root-navigator">
        <Tab.Screen name="Home" component={Home} options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={size} />
          ),
          headerShown: false,
        }} />
        <Tab.Screen options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="trophy" color={color} size={size} />
          ),
          headerShown: false,
        }} name="Leaderboard" component={Leaderboard} />
        <Tab.Screen options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" color={color} size={size} />
          ),
          headerShown: false,
        }} name="Friend" component={Friend} />
        <Tab.Screen options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="albums" color={color} size={size} />
          ),
          headerShown: false,
        }} name="Collection" component={Collection} />
        <Tab.Screen options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" color={color} size={size} />
          ),
          headerShown: false,
        }} name="Profile" component={Profile} />
      </Tab.Navigator>
     </NavigationContainer>
   );
 }
