import { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Avatar } from '../components/common/Avatar';
import { ThemeToggle } from '../components/common/ThemeToggle';
import { profile } from '../data';
import { useDrawer } from './DrawerContext';
import { radius, spacing } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { MainTabParamList } from '../types';
import { navigateToTab } from '../utils/navigation';

const DRAWER_WIDTH = Dimensions.get('window').width * 0.78;

type DrawerItem = {
  id: string;
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  tab?: keyof MainTabParamList;
  section?: 'main' | 'extra';
};

const mainItems: DrawerItem[] = [
  { id: 'home', label: 'Home', icon: 'home-outline', tab: 'Dashboard', section: 'main' },
  { id: 'courses', label: 'Explore Courses', icon: 'book-open-variant', tab: 'Courses', section: 'main' },
  { id: 'learning', label: 'My Learning', icon: 'school-outline', tab: 'MyLearning', section: 'main' },
  { id: 'profile', label: 'Profile', icon: 'account-outline', tab: 'Profile', section: 'main' },
];

const extraItems: DrawerItem[] = [
  { id: 'categories', label: 'Categories', icon: 'view-grid-outline', tab: 'Courses', section: 'extra' },
  { id: 'schedule', label: "Today's Schedule", icon: 'calendar-clock', tab: 'Dashboard', section: 'extra' },
  { id: 'certificates', label: 'Certificates', icon: 'certificate-outline', tab: 'MyLearning', section: 'extra' },
  { id: 'bookmarks', label: 'Saved Courses', icon: 'bookmark-outline', tab: 'MyLearning', section: 'extra' },
  { id: 'settings', label: 'Settings', icon: 'cog-outline', tab: 'Profile', section: 'extra' },
  { id: 'help', label: 'Help & Support', icon: 'help-circle-outline', tab: 'Profile', section: 'extra' },
];

export function AppDrawer() {
  const { isOpen, closeDrawer } = useDrawer();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isOpen) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 260,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 260,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -DRAWER_WIDTH,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 220,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isOpen, slideAnim, fadeAnim]);

  const handleNavigate = (tab?: keyof MainTabParamList) => {
    if (tab) {
      navigateToTab(navigation as Parameters<typeof navigateToTab>[0], tab);
    }
    closeDrawer();
  };

  const renderItem = (item: DrawerItem) => (
    <Pressable
      key={item.id}
      style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
      onPress={() => handleNavigate(item.tab)}
    >
      <MaterialCommunityIcons name={item.icon} size={22} color={colors.textSecondary} />
      <Text style={styles.menuLabel}>{item.label}</Text>
      <MaterialCommunityIcons name="chevron-right" size={18} color={colors.textMuted} />
    </Pressable>
  );

  return (
    <Modal visible={isOpen} transparent animationType="none" onRequestClose={closeDrawer}>
      <View style={styles.overlay}>
        <Animated.View style={[styles.backdrop, { opacity: fadeAnim }]}>
          <Pressable
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
            onPress={closeDrawer}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.drawer,
            {
              width: DRAWER_WIDTH,
              paddingTop: insets.top + spacing.base,
              paddingBottom: insets.bottom + spacing.base,
              transform: [{ translateX: slideAnim }],
            },
          ]}
        >
          <View style={styles.drawerHeader}>
            <Avatar uri={profile.avatar} size={52} />
            <View style={styles.drawerUserInfo}>
              <Text style={styles.drawerUserName}>{profile.name}</Text>
              <Text style={styles.drawerUserTitle}>{profile.title}</Text>
            </View>
            <Pressable onPress={closeDrawer} style={styles.closeButton}>
              <MaterialCommunityIcons name="close" size={22} color={colors.textSecondary} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} style={styles.menuScroll}>
            <Text style={styles.sectionLabel}>MAIN</Text>
            {mainItems.map(renderItem)}

            <Text style={[styles.sectionLabel, styles.sectionLabelExtra]}>MORE</Text>
            {extraItems.map(renderItem)}
          </ScrollView>

          <ThemeToggle variant="row" />

          <Pressable
            style={styles.logoutButton}
            onPress={() => {
              closeDrawer();
              navigation.getParent()?.reset({
                index: 0,
                routes: [{ name: 'Auth' as never }],
              });
            }}
          >
            <MaterialCommunityIcons name="logout" size={20} color={colors.error} />
            <Text style={styles.logoutText}>Logout</Text>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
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
    overlay: {
      flex: 1,
      flexDirection: 'row',
    },
    backdrop: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: colors.overlay,
    },
    drawer: {
      backgroundColor: colors.card,
      borderRightWidth: 1,
      borderRightColor: colors.borderSubtle,
      paddingHorizontal: spacing.lg,
    },
    drawerHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.xl,
      gap: spacing.md,
    },
    drawerUserInfo: {
      flex: 1,
    },
    drawerUserName: {
      ...typography.h4,
      fontSize: 16,
    },
    drawerUserTitle: {
      ...typography.caption,
      color: colors.textSecondary,
      marginTop: 2,
    },
    closeButton: {
      padding: spacing.xs,
    },
    menuScroll: {
      flex: 1,
    },
    sectionLabel: {
      ...typography.labelUpper,
      fontSize: 10,
      marginBottom: spacing.sm,
      marginTop: spacing.sm,
    },
    sectionLabelExtra: {
      marginTop: spacing.lg,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.sm,
      borderRadius: radius.md,
      gap: spacing.md,
      marginBottom: spacing.xxs,
    },
    menuItemPressed: {
      backgroundColor: colors.iconBg,
    },
    menuLabel: {
      ...typography.body,
      color: colors.textPrimary,
      flex: 1,
    },
    logoutButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.base,
      paddingHorizontal: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.borderSubtle,
      marginTop: spacing.sm,
    },
    logoutText: {
      ...typography.body,
      color: colors.error,
      fontWeight: '600',
    },
  });
