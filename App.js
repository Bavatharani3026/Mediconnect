import { useState, useEffect } from 'react';
import { Alert, View, Text, Pressable, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, Session, shadow } from './src/ui';
import {
  IconCompass,
  IconCalendar,
  IconBell,
  IconHelp,
  IconUser,
} from './src/icons';
import { supabase } from './src/db';
import * as S from './src/screens';
import { Staff } from './src/staff';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const renderTabIcon = (name, color) => {
  switch (name) {
    case 'Browse': return <IconCompass size={19} color={color} />;
    case 'Bookings': return <IconCalendar size={19} color={color} />;
    case 'Alerts': return <IconBell size={19} color={color} />;
    case 'Support': return <IconHelp size={19} color={color} />;
    case 'Profile': return <IconUser size={19} color={color} />;
    default: return <IconCompass size={19} color={color} />;
  }
};

function CustomTabBar({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[tb.wrap, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      <View style={tb.inner}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const { options } = descriptors[route.key];
          const label = options.tabBarLabel ?? options.title ?? route.name;
          const color = focused ? C.primary : C.muted;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={focused ? { selected: true } : {}}
              onPress={onPress}
              style={tb.item}
            >
              <View style={[tb.iconPill, focused && tb.iconPillActive]}>
                {renderTabIcon(route.name, color)}
              </View>
              <Text style={[tb.label, focused && tb.labelActive]} numberOfLines={1}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function Tabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Browse" component={S.Browse} />
      <Tab.Screen name="Bookings" component={S.Bookings} />
      <Tab.Screen name="Alerts" component={S.Alerts} />
      <Tab.Screen name="Support" component={S.Support} />
      <Tab.Screen name="Profile" component={S.Profile} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [me, setMe] = useState(null);
  useEffect(() => {
    setMe(null);
    if (user) supabase.from('profiles').select('role,active').eq('id', user.id).single().then(({ data }) => {
      if (data && !data.active) { Alert.alert('This account is deactivated'); supabase.auth.signOut(); }
      else setMe(data ?? { role: 'patient' });
    });
  }, [user?.id]);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Session.Provider value={{ user, setUser }}>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: C.primaryDark },
              headerTintColor: '#FFFFFF',
              headerTitleStyle: { fontWeight: '700', fontSize: 17 },
              headerShadowVisible: false,
            }}
          >
            {user && !me ? (
              <Stack.Screen name="Loading" component={View} />
            ) : user && me.role !== 'patient' ? (
              <Stack.Screen name="Dashboard" component={Staff} initialParams={{ role: me.role }} options={{ title: me.role === 'admin' ? 'Admin' : 'Doctor' }} />
            ) : user ? (
              <>
                <Stack.Screen name="Home" component={Tabs} options={{ headerShown: false }} />
                <Stack.Screen name="Book" component={S.Book} options={{ title: 'Book appointment' }} />
              </>
            ) : (
              <Stack.Screen
                name="MediConnect"
                component={S.Auth}
                options={{ headerShown: false }}
              />
            )}
          </Stack.Navigator>
        </NavigationContainer>
      </Session.Provider>
    </SafeAreaProvider>
  );
}

const tb = StyleSheet.create({
  wrap: {
    backgroundColor: C.card,
    borderTopWidth: 1,
    borderTopColor: C.line,
    paddingTop: 8,
    paddingHorizontal: 8,
    ...shadow.md,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  iconPill: {
    width: 44,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 3,
  },
  iconPillActive: {
    backgroundColor: C.primarySoft,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: C.muted,
  },
  labelActive: {
    color: C.primary,
    fontWeight: '800',
  },
});
