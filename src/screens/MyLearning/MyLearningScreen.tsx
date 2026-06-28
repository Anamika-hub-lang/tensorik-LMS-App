import { useState, useMemo } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenHeader } from '../../components/common/ScreenHeader';
import { ProgressBar } from '../../components/common/ProgressBar';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { useAppHeader } from '../../hooks/useAppHeader';
import { useScrollBottomPadding } from '../../hooks/useScrollBottomPadding';
import { useEnrollment } from '../../context/EnrollmentContext';
import { enrolledCourses, learningActivity, profile } from '../../data';
import { radius, shadows, spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { EnrolledCourse, MainTabParamList, RootStackParamList } from '../../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'MyLearning'>,
  NativeStackScreenProps<RootStackParamList>
>;

type TabType = 'Enrolled' | 'Completed';

export function MyLearningScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<TabType>('Enrolled');
  const { getHeaderProps } = useAppHeader();
  const headerProps = getHeaderProps(navigation);
  const scrollBottomPadding = useScrollBottomPadding(spacing.xl);
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const { getDynamicEnrolledCourses } = useEnrollment();

  const allEnrolled = useMemo(
    () => [...getDynamicEnrolledCourses(), ...enrolledCourses],
    [getDynamicEnrolledCourses]
  );

  const displayedCourses =
    activeTab === 'Enrolled'
      ? allEnrolled.filter((c) => c.progress < 100)
      : allEnrolled.filter((c) => c.progress >= 100);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader avatarUri={profile.avatar} title="Lumina Learning" {...headerProps} />

      <Text style={styles.screenTitle}>My Learning</Text>

      <View style={styles.tabs}>
        {(['Enrolled', 'Completed'] as TabType[]).map((tab) => (
          <Pressable
            key={tab}
            style={styles.tab}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab}
            </Text>
            {activeTab === tab && <View style={styles.tabIndicator} />}
          </Pressable>
        ))}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: scrollBottomPadding }]}
      >
        {displayedCourses.map((course) => (
          <EnrolledCourseCard key={course.id} course={course} />
        ))}

        <View style={styles.activitySection}>
          <View style={styles.activityHeader}>
            <Text style={styles.activityTitle}>Learning Activity</Text>
            <Pressable style={styles.filterDropdown}>
              <Text style={styles.filterText}>This Month</Text>
              <MaterialCommunityIcons name="chevron-down" size={18} color={colors.textSecondary} />
            </Pressable>
          </View>

          <View style={styles.statsGrid}>
            <StatCard
              icon="timer-outline"
              value={learningActivity.hoursSpent.toString()}
              label="Hours Spent"
            />
            <StatCard
              icon="star-four-points-outline"
              value={learningActivity.lessonsFinished.toString()}
              label="Lessons Finished"
            />
            <StatCard
              icon="medal-outline"
              value={learningActivity.certificates.toString()}
              label="Certificates"
            />
            <StatCard
              icon="chart-line"
              value={`${learningActivity.avgQuizScore}%`}
              label="Avg. Quiz Score"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function EnrolledCourseCard({ course }: { course: EnrolledCourse }) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  if (course.type === 'featured') {
    return (
      <View style={styles.featuredCard}>
        <Image source={{ uri: course.image }} style={styles.featuredImage} />
        <View style={styles.featuredContent}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryBadgeText}>{course.category}</Text>
          </View>
          <Text style={styles.featuredTitle}>{course.title}</Text>
          <Text style={styles.featuredDesc} numberOfLines={2}>{course.description}</Text>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Course Progress</Text>
            <Text style={styles.progressValue}>{course.progress}%</Text>
          </View>
          <ProgressBar progress={course.progress} />
        </View>
      </View>
    );
  }

  if (course.type === 'standard') {
    return (
      <View style={styles.standardCard}>
        <Image source={{ uri: course.image }} style={styles.standardImage} />
        <View style={styles.standardContent}>
          <Text style={styles.standardTitle}>{course.title}</Text>
          <Text style={styles.standardDesc}>{course.description}</Text>
          <Text style={styles.progressPercent}>{course.progress}%</Text>
          <ProgressBar progress={course.progress} height={4} />
        </View>
      </View>
    );
  }

  if (course.type === 'compact') {
    return (
      <View style={styles.compactCard}>
        <View style={styles.compactIcon}>
          <MaterialCommunityIcons name="brush" size={20} color={colors.primaryLight} />
        </View>
        <View style={styles.compactContent}>
          <Text style={styles.compactTitle}>{course.title}</Text>
          <ProgressBar progress={course.progress} height={3} style={styles.compactProgress} />
        </View>
        <Text style={styles.lessonsCount}>
          {course.lessonsCompleted}/{course.totalLessons} Lessons
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.resumeCard}>
      <View style={styles.resumeIcon}>
        <MaterialCommunityIcons name="cellphone" size={20} color={colors.primaryLight} />
      </View>
      <View style={styles.resumeContent}>
        <Text style={styles.resumeTitle}>{course.title}</Text>
        <Text style={styles.resumeSubtext}>
          Continue where you left off: {course.resumeLesson}
        </Text>
      </View>
      <PrimaryButton
        title="Resume"
        onPress={() => {}}
        style={styles.resumeButton}
      />
    </View>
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
      <MaterialCommunityIcons name={icon} size={20} color={colors.textMuted} />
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
    screenTitle: {
      ...typography.h1,
      fontSize: 26,
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.base,
    },
    tabs: {
      flexDirection: 'row',
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.lg,
      gap: spacing.xl,
    },
    tab: {
      paddingBottom: spacing.sm,
    },
    tabText: {
      ...typography.body,
      color: colors.textMuted,
      fontWeight: '500',
    },
    tabTextActive: {
      color: colors.textWhite,
      fontWeight: '600',
    },
    tabIndicator: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 3,
      backgroundColor: colors.primary,
      borderRadius: radius.full,
    },
    scrollContent: {
      paddingHorizontal: spacing.lg,
    },
    featuredCard: {
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      overflow: 'hidden',
      marginBottom: spacing.base,
      ...shadows.card,
    },
    featuredImage: {
      width: '100%',
      height: 160,
      resizeMode: 'cover',
    },
    featuredContent: {
      padding: spacing.base,
    },
    categoryBadge: {
      alignSelf: 'flex-start',
      backgroundColor: colors.overlayLight,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xxs,
      borderRadius: radius.sm,
      marginBottom: spacing.sm,
    },
    categoryBadgeText: {
      ...typography.caption,
      color: colors.primaryLight,
      fontWeight: '600',
    },
    featuredTitle: {
      ...typography.h4,
      marginBottom: spacing.xs,
    },
    featuredDesc: {
      ...typography.bodySmall,
      marginBottom: spacing.base,
    },
    progressHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.sm,
    },
    progressLabel: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    progressValue: {
      ...typography.caption,
      color: colors.textSecondary,
      fontWeight: '600',
    },
    standardCard: {
      flexDirection: 'row',
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      overflow: 'hidden',
      marginBottom: spacing.base,
      padding: spacing.md,
      gap: spacing.md,
    },
    standardImage: {
      width: 80,
      height: 80,
      borderRadius: radius.md,
      resizeMode: 'cover',
    },
    standardContent: {
      flex: 1,
    },
    standardTitle: {
      ...typography.body,
      fontWeight: '600',
      color: colors.textWhite,
      marginBottom: spacing.xxs,
    },
    standardDesc: {
      ...typography.caption,
      marginBottom: spacing.sm,
    },
    progressPercent: {
      ...typography.caption,
      color: colors.textSecondary,
      marginBottom: spacing.xs,
      textAlign: 'right',
    },
    compactCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      padding: spacing.base,
      marginBottom: spacing.base,
      gap: spacing.md,
    },
    compactIcon: {
      width: 40,
      height: 40,
      borderRadius: radius.sm,
      backgroundColor: colors.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    compactContent: {
      flex: 1,
    },
    compactTitle: {
      ...typography.bodySmall,
      color: colors.textWhite,
      fontWeight: '600',
      marginBottom: spacing.sm,
    },
    compactProgress: {
      marginTop: spacing.xs,
    },
    lessonsCount: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    resumeCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      padding: spacing.base,
      marginBottom: spacing.base,
      gap: spacing.md,
    },
    resumeIcon: {
      width: 40,
      height: 40,
      borderRadius: radius.sm,
      backgroundColor: colors.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    resumeContent: {
      flex: 1,
    },
    resumeTitle: {
      ...typography.bodySmall,
      color: colors.textWhite,
      fontWeight: '600',
    },
    resumeSubtext: {
      ...typography.caption,
      marginTop: 2,
    },
    resumeButton: {
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
    },
    activitySection: {
      marginTop: spacing.lg,
    },
    activityHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.base,
    },
    activityTitle: {
      ...typography.h4,
    },
    filterDropdown: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    filterText: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },
    statsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.md,
    },
    statCard: {
      width: '47%',
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      padding: spacing.base,
      ...shadows.sm,
    },
    statValue: {
      ...typography.h2,
      fontSize: 22,
      marginTop: spacing.sm,
      marginBottom: spacing.xxs,
    },
    statLabel: {
      ...typography.caption,
      color: colors.textMuted,
    },
  });
