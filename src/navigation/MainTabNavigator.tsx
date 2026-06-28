import { StyleSheet, View, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DashboardScreen } from '../screens/Dashboard/DashboardScreen';
import { CoursesScreen } from '../screens/Courses/CoursesScreen';
import { MyLearningScreen } from '../screens/MyLearning/MyLearningScreen';
import { ProfileScreen } from '../screens/Profile/ProfileScreen';
import { DrawerProvider } from './DrawerContext';
import { AppDrawer } from './AppDrawer';
import { TAB_BAR_BASE_HEIGHT } from '../constants/layout';
import { radius, spacing } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { MainTabParamList } from '../types';

const Tab = createBottomTabNavigator<MainTabParamList>();

type TabIconName = keyof typeof MaterialCommunityIcons.glyphMap;

const tabConfig: Record<
  keyof MainTabParamList,
  { icon: TabIconName; iconActive: TabIconName; label: string }
> = {
  Dashboard: { icon: 'home-outline', iconActive: 'home', label: 'Home' },
  Courses: { icon: 'book-open-variant', iconActive: 'book-open-variant', label: 'My Courses' },
  MyLearning: { icon: 'magnify', iconActive: 'magnify', label: 'Search' },
  Profile: { icon: 'account-outline', iconActive: 'account', label: 'Profile' },
};

function TabNavigator() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const bottomPadding = Math.max(insets.bottom, spacing.sm);
  const tabBarHeight = TAB_BAR_BASE_HEIGHT + bottomPadding;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.borderLight,
          borderTopWidth: 1,
          height: tabBarHeight,
          paddingBottom: bottomPadding,
          paddingTop: spacing.sm,
          elevation: 12,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.25,
          shadowRadius: 8,
        },
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.textWhite,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: styles.tabLabel,
        tabBarItemStyle: styles.tabItem,
        tabBarIcon: ({ focused, color }) => {
          const config = tabConfig[route.name];
          const iconName = focused ? config.iconActive : config.icon;
          return (
            <View style={[styles.tabIconWrap, focused && styles.tabIconActive]}>
              <MaterialCommunityIcons
                name={iconName}
                size={20}
                color={focused ? colors.textWhite : color}
              />
            </View>
          );
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ tabBarLabel: tabConfig.Dashboard.label }}
      />
      <Tab.Screen
        name="Courses"
        component={CoursesScreen}
        options={{ tabBarLabel: tabConfig.Courses.label }}
      />
      <Tab.Screen
        name="MyLearning"
        component={MyLearningScreen}
        options={{ tabBarLabel: tabConfig.MyLearning.label }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarLabel: tabConfig.Profile.label }}
      />
    </Tab.Navigator>
  );
}

export function MainTabNavigator() {
  const styles = useThemedStyles(createStyles);

  return (
    <DrawerProvider>
      <View style={styles.wrapper}>
        <TabNavigator />
        <AppDrawer />
      </View>
    </DrawerProvider>
  );
}

const createStyles = ({
  colors,
  typography,
}: {
  colors: import('../theme/palettes').ColorPalette;
  typography: import('../theme/typography').Typography;
}) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },
    tabItem: {
      paddingTop: spacing.xxs,
    },
    tabLabel: {
      ...typography.tab,
      fontSize: 11,
      fontWeight: '600',
      marginTop: spacing.xxs,
      marginBottom: Platform.OS === 'android' ? spacing.xxs : 0,
    },
    tabIconWrap: {
      width: 40,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.full,
    },
    tabIconActive: {
      backgroundColor: colors.primary,
      width: 48,
      height: 36,
    },
  });
