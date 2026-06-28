import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenHeader } from '../../components/common/ScreenHeader';
import { Avatar } from '../../components/common/Avatar';
import { ThemeToggle } from '../../components/common/ThemeToggle';
import { ProgressBar } from '../../components/common/ProgressBar';
import { useAppHeader } from '../../hooks/useAppHeader';
import { useScrollBottomPadding } from '../../hooks/useScrollBottomPadding';
import { profile } from '../../data';
import { radius, spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { MainTabParamList, RootStackParamList } from '../../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Profile'>,
  NativeStackScreenProps<RootStackParamList>
>;

const settingsItems = [
  { id: '1', icon: 'account-outline' as const, label: 'Personal Information' },
  { id: '2', icon: 'shield-outline' as const, label: 'Privacy & Security' },
  { id: '3', icon: 'credit-card-outline' as const, label: 'Subscription Plan' },
  {
    id: '4',
    icon: 'web' as const,
    label: 'Language Preference',
    value: 'English (US)',
  },
];

export function ProfileScreen({ navigation }: Props) {
  const goalProgress = Math.round(
    (profile.dailyGoalProgress / profile.dailyGoalMinutes) * 100
  );
  const { getHeaderProps } = useAppHeader();
  const headerProps = getHeaderProps(navigation);
  const scrollBottomPadding = useScrollBottomPadding(spacing.xl);
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          const root = navigation.getParent()?.getParent();
          root?.reset({
            index: 0,
            routes: [{ name: 'Auth' }],
          });
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader avatarUri={profile.avatar} title="Lumina Learning" {...headerProps} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: scrollBottomPadding }]}
      >
        <View style={styles.profileHeader}>
          <Avatar uri={profile.avatar} size={100} showEdit />
          <Text style={styles.userName}>{profile.name}</Text>
          <Text style={styles.userTitle}>{profile.title}</Text>
        </View>

        <View style={styles.statsRow}>
          <StatCard
            icon="check-circle-outline"
            value={profile.completedCourses.toString()}
            label="COMPLETED"
          />
          <StatCard
            icon="medal-outline"
            value={profile.certificates.toString()}
            label="CERTIFICATES"
          />
          <StatCard
            icon="fire"
            value={`${profile.streak}d`}
            label="STREAK"
          />
        </View>

        <Text style={styles.sectionLabel}>ACCOUNT SETTINGS</Text>
        <View style={styles.themeToggle}>
          <ThemeToggle />
        </View>
        <View style={styles.settingsList}>
          {settingsItems.map((item) => (
            <Pressable key={item.id} style={styles.settingsItem}>
              <MaterialCommunityIcons name={item.icon} size={22} color={colors.textSecondary} />
              <Text style={styles.settingsLabel}>{item.label}</Text>
              {item.value && <Text style={styles.settingsValue}>{item.value}</Text>}
              <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textMuted} />
            </Pressable>
          ))}
          <Pressable style={styles.settingsItem} onPress={handleLogout}>
            <MaterialCommunityIcons name="logout" size={22} color={colors.error} />
            <Text style={styles.logoutLabel}>Logout Account</Text>
            <View style={styles.spacer} />
          </Pressable>
        </View>

        <View style={styles.goalCard}>
          <Text style={styles.goalTitle}>Daily Learning Goal</Text>
          <View style={styles.goalHeader}>
            <Text style={styles.goalProgress}>
              {profile.dailyGoalProgress} / {profile.dailyGoalMinutes} minutes today
            </Text>
            <Text style={styles.goalPercent}>{goalProgress}%</Text>
          </View>
          <ProgressBar progress={goalProgress} height={8} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({
  icon,
  value,
  label,
}: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  value: string;
  label: string;
}) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.statCard}>
      <MaterialCommunityIcons name={icon} size={20} color={colors.textWhite} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const createStyles = ({
  colors,
  typography,
}: {
  colors: import('../../theme/palettes').ColorPalette;
  typography: import('../../theme/typography').Typography;
}) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContent: {
      paddingHorizontal: spacing.lg,
    },
    profileHeader: {
      alignItems: 'center',
      paddingVertical: spacing.xl,
    },
    userName: {
      ...typography.h2,
      marginTop: spacing.base,
      marginBottom: spacing.xs,
    },
    userTitle: {
      ...typography.body,
      color: colors.textSecondary,
    },
    statsRow: {
      flexDirection: 'row',
      gap: spacing.sm,
      marginBottom: spacing.xl,
    },
    statCard: {
      flex: 1,
      backgroundColor: colors.cardSettings,
      borderRadius: radius.lg,
      padding: spacing.base,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    statValue: {
      ...typography.h3,
      fontSize: 20,
      marginTop: spacing.sm,
      marginBottom: spacing.xxs,
    },
    statLabel: {
      ...typography.labelUpper,
      fontSize: 9,
      color: colors.textMuted,
    },
    sectionLabel: {
      ...typography.labelUpper,
      marginBottom: spacing.md,
    },
    themeToggle: {
      marginBottom: spacing.base,
    },
    settingsList: {
      gap: spacing.sm,
      marginBottom: spacing.xl,
    },
    settingsItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.cardSettings,
      borderRadius: radius.lg,
      padding: spacing.base,
      gap: spacing.md,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    settingsLabel: {
      ...typography.body,
      color: colors.textPrimary,
      flex: 1,
    },
    settingsValue: {
      ...typography.bodySmall,
      color: colors.primary,
      marginRight: spacing.xs,
    },
    logoutLabel: {
      ...typography.body,
      color: colors.error,
      flex: 1,
    },
    spacer: {
      width: 20,
    },
    goalCard: {
      backgroundColor: colors.cardSettings,
      borderRadius: radius.lg,
      padding: spacing.lg,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    goalTitle: {
      ...typography.h4,
      marginBottom: spacing.base,
    },
    goalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.md,
    },
    goalProgress: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },
    goalPercent: {
      ...typography.bodySmall,
      color: colors.textWhite,
      fontWeight: '600',
    },
  });
