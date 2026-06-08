import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar, Text, View, StyleSheet } from 'react-native';
import { useFonts, Nunito_400Regular, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold, Nunito_900Black } from '@expo-google-fonts/nunito';
import { Bangers_400Regular } from '@expo-google-fonts/bangers';

import { AppProvider, useApp } from './src/context/AppContext';
import { Colors, Fonts } from './src/theme';

import FeedScreen               from './src/screens/FeedScreen';
import LogCatchScreen           from './src/screens/LogCatchScreen';
import ProfileScreen            from './src/screens/ProfileScreen';
import ShopScreen               from './src/screens/ShopScreen';
import { PartyScreen, NotificationsScreen }       from './src/screens/PartyAndNotificationsScreen';
import { AdminLoginScreen, AdminDashboardScreen } from './src/screens/AdminScreen';
import CatchNotifPopup          from './src/components/CatchNotifPopup';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ─── Tab Icons ────────────────────────────────────────────────────────────────
function TabIcon({ emoji, label, focused }) {
  return (
    <View style={tabStyles.iconWrap}>
      <Text style={tabStyles.emoji}>{emoji}</Text>
      <Text style={[tabStyles.label, { color: focused ? Colors.accent : Colors.text3 }]}>{label}</Text>
      {focused && <View style={tabStyles.dot} />}
    </View>
  );
}

// ─── Main Tab Navigator ───────────────────────────────────────────────────────
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.bg2,
          borderTopColor:  Colors.border,
          borderTopWidth:  1,
          height: 70,
          paddingBottom: 10,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="Feed"
        component={FeedScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" label="Feed"    focused={focused} /> }}
      />
      <Tab.Screen
        name="Log"
        component={LogCatchScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="➕" label="Log"     focused={focused} /> }}
      />
      <Tab.Screen
        name="Shop"
        component={ShopScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🛒" label="Shop"    focused={focused} /> }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🎣" label="Profile" focused={focused} /> }}
      />
    </Tab.Navigator>
  );
}

// ─── Root Stack Navigator ─────────────────────────────────────────────────────
function RootNavigator() {
  const { activeNotifPopup, dismissNotifPopup } = useApp();

  return (
    <>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main"           component={MainTabs} />
        <Stack.Screen name="Party"          component={PartyScreen} />
        <Stack.Screen name="Notifications"  component={NotificationsScreen} />
        <Stack.Screen name="AdminLogin"     component={AdminLoginScreen} />
        <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
      </Stack.Navigator>

      {/* Global catch notification popup */}
      <CatchNotifPopup
        data={activeNotifPopup}
        onClose={dismissNotifPopup}
        onViewFeed={dismissNotifPopup}
      />
    </>
  );
}

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [fontsLoaded] = useFonts({
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
    Nunito_900Black,
    Bangers_400Regular,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: Colors.accent, fontSize: 18 }}>🎣 Loading MyFish...</Text>
      </View>
    );
  }

  return (
    <AppProvider>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg2} />
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AppProvider>
  );
}

const tabStyles = StyleSheet.create({
  iconWrap: { alignItems: 'center', justifyContent: 'center', paddingTop: 8 },
  emoji: { fontSize: 22 },
  label: { fontSize: 10, fontFamily: Fonts.bold, marginTop: 2 },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: Colors.accent, marginTop: 2 },
});
