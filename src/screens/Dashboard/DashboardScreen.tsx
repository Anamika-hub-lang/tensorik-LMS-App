import { ScrollView, StyleSheet, Text, View, Pressable, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenHeader } from '../../components/common/ScreenHeader';
import { ContinueLearningCard } from '../../components/cards/ContinueLearningCard';
import { CourseCard } from '../../components/cards/CourseCard';
import { SectionTitle } from '../../components/common/SectionTitle';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { useAppHeader } from '../../hooks/useAppHeader';
import { useScrollBottomPadding } from '../../hooks/useScrollBottomPadding';
import { useEnrollment } from '../../context/EnrollmentContext';
import {
  continueLearning,
  profile,
  schedule,
  getRecommendedCourses,
  categories,
} from '../../data';
import { radius, spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { MainTabParamList, RootStackParamList } from '../../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Dashboard'>,
  NativeStackScreenProps<RootStackParamList>
>;

const dashboardCategories = categories.filter((c) =>
  ['coding', 'design', 'finance'].includes(c.id)
);

export function DashboardScreen({ navigation }: Props) {
  const recommended = getRecommendedCourses();
  const { isEnrolled } = useEnrollment();
  const { getHeaderProps } = useAppHeader();
  const headerProps = getHeaderProps(navigation);
  const scrollBottomPadding = useScrollBottomPadding(spacing.xl);
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        avatarUri={profile.avatar}
        title="Lumina Learning"
        {...headerProps}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: scrollBottomPadding }]}
      >
        <LinearGradient
          colors={[colors.welcomeGradientStart, colors.welcomeGradientEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.welcomeCard}
        >
          <Text style={styles.greeting}>Hello, Alex!</Text>
          <Text style={styles.welcomeSubtext}>
            You've completed {profile.weeklyGoalProgress}% of your weekly goal. Keep the momentum going!
          </Text>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>12 Days</Text>
              <Text style={styles.statLabel}>Streak</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{profile.points} Points</Text>
              <Text style={styles.statLabel}>Points</Text>
            </View>
          </View>
        </LinearGradient>

        <ContinueLearningCard
          label={continueLearning.label}
          title={continueLearning.title}
          subtitle={continueLearning.subtitle}
          progress={continueLearning.progress}
          image={continueLearning.image}
          onPress={() =>
            navigation.navigate('CourseDetails', { courseId: continueLearning.courseId })
          }
          style={styles.continueCard}
        />

        <View style={styles.scheduleCard}>
          <Text style={styles.scheduleTitle}>Today's Schedule</Text>
          {schedule.map((item) => (
            <View key={item.id} style={styles.scheduleItem}>
              <View
                style={[
                  styles.scheduleDot,
                  item.isActive && styles.scheduleDotActive,
                  item.isCompleted && styles.scheduleDotCompleted,
                ]}
              />
              <View style={styles.scheduleContent}>
                <Text
                  style={[
                    styles.scheduleItemTitle,
                    item.isCompleted && styles.scheduleCompleted,
                  ]}
                >
                  {item.title}
                </Text>
                <Text style={styles.scheduleMeta}>
                  {item.isCompleted
                    ? 'Completed'
                    : `${item.time} • ${item.category}`}
                </Text>
              </View>
            </View>
          ))}
          <PrimaryButton
            title="View Calendar"
            onPress={() => {}}
            style={styles.calendarButton}
          />
        </View>

        <SectionTitle title="Categories" actionLabel="View All" />
        <FlatList
          data={dashboardCategories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.categoriesList}
          renderItem={({ item }) => (
            <Pressable style={styles.categoryItem}>
              <View style={styles.categoryCircle}>
                <MaterialCommunityIcons
                  name={item.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                  size={28}
                  color={colors.textSecondary}
                />
              </View>
              <Text style={styles.categoryLabel}>{item.name}</Text>
            </Pressable>
          )}
        />

        <SectionTitle title="Recommended for You" />
        {recommended.map((course) => (
          <CourseCard
            key={course.id}
            course={{ ...course, isEnrolled: isEnrolled(course.id) || !!course.isEnrolled }}
            variant="recommended"
            onPress={() => navigation.navigate('CourseDetails', { courseId: course.id })}
            onEnrollPress={() => {
              if (isEnrolled(course.id) || course.isEnrolled) {
                navigation.navigate('CourseDetails', { courseId: course.id });
              } else {
                navigation.navigate('Enroll', { courseId: course.id });
              }
            }}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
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
    welcomeCard: {
      borderRadius: radius.lg,
      padding: spacing.lg,
      marginBottom: spacing.xl,
    },
    greeting: {
      ...typography.h2,
      color: colors.textWhite,
      marginBottom: spacing.sm,
    },
    welcomeSubtext: {
      ...typography.bodySmall,
      color: colors.textWhite,
      opacity: 0.9,
      marginBottom: spacing.base,
    },
    statsRow: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    statBox: {
      flex: 1,
      backgroundColor: colors.overlayLight,
      borderRadius: radius.md,
      padding: spacing.md,
    },
    statValue: {
      ...typography.h4,
      color: colors.textWhite,
      fontWeight: '700',
    },
    statLabel: {
      ...typography.caption,
      color: colors.textWhite,
      opacity: 0.8,
    },
    continueCard: {
      marginBottom: spacing.xl,
    },
    scheduleCard: {
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      padding: spacing.lg,
      marginBottom: spacing.xl,
    },
    scheduleTitle: {
      ...typography.h4,
      marginBottom: spacing.base,
    },
    scheduleItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: spacing.md,
      gap: spacing.md,
    },
    scheduleDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.dotInactive,
      marginTop: 6,
    },
    scheduleDotActive: {
      backgroundColor: colors.dotActive,
    },
    scheduleDotCompleted: {
      backgroundColor: colors.dotCompleted,
    },
    scheduleContent: {
      flex: 1,
    },
    scheduleItemTitle: {
      ...typography.bodySmall,
      color: colors.textWhite,
      fontWeight: '600',
    },
    scheduleCompleted: {
      textDecorationLine: 'line-through',
      color: colors.textMuted,
      fontWeight: '400',
    },
    scheduleMeta: {
      ...typography.caption,
      marginTop: 2,
    },
    calendarButton: {
      marginTop: spacing.sm,
    },
    categoriesList: {
      paddingBottom: spacing.xl,
    },
    categoryItem: {
      alignItems: 'center',
      marginRight: spacing.lg,
    },
    categoryCircle: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: colors.iconBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.sm,
    },
    categoryLabel: {
      ...typography.caption,
      color: colors.textSecondary,
    },
  });
