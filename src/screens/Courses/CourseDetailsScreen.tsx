import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenHeader } from '../../components/common/ScreenHeader';
import { Badge } from '../../components/common/Badge';
import { LessonItem } from '../../components/cards/LessonItem';
import { ProgressBar } from '../../components/common/ProgressBar';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { useEnrollment } from '../../context/EnrollmentContext';
import { getCourseDetail, getInstructorById, profile } from '../../data';
import { navigateToProfile } from '../../utils/navigation';
import { radius, shadows, spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { CurriculumModule, RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'CourseDetails'>;

export function CourseDetailsScreen({ navigation, route }: Props) {
  const { courseId } = route.params;
  const course = getCourseDetail(courseId);
  const [expandedModule, setExpandedModule] = useState<string | null>('mod-1');
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const { isEnrolled } = useEnrollment();
  const footerHeight = 130 + insets.bottom;
  const enrolled = isEnrolled(courseId);

  if (!course) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Course not found</Text>
      </SafeAreaView>
    );
  }

  const instructor = getInstructorById(course.instructorId);

  const toggleModule = (moduleId: string) => {
    setExpandedModule(expandedModule === moduleId ? null : moduleId);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="Lumina Learning"
        showBack
        showShare
        avatarUri={profile.avatar}
        variant="detail"
        onBackPress={() => navigation.goBack()}
        onAvatarPress={() => navigateToProfile(navigation)}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: footerHeight }]}
      >
        <View style={styles.heroContainer}>
          <Image source={{ uri: course.image }} style={styles.heroImage} />
          <View style={styles.heroOverlay} />
          {course.status && (
            <View style={styles.statusBadge}>
              <Badge label={course.status} variant="grey" />
            </View>
          )}
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>
              {course.rating} ★ ({formatReviews(course.reviewCount)} Reviews)
            </Text>
          </View>
          <Pressable style={styles.playButton}>
            <MaterialCommunityIcons name="play" size={32} color={colors.textDark} />
          </Pressable>
          <Text style={styles.heroTitle}>{course.title}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About this course</Text>
          <Text style={styles.aboutText}>{course.about}</Text>
          <View style={styles.metaRow}>
            <MetaItem icon="clock-outline" text={course.duration} />
            <MetaItem icon="chart-bar" text={course.level} />
            <MetaItem icon="web" text={course.languages.join(', ')} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course Curriculum</Text>
          {course.curriculum.map((module) => (
            <CurriculumAccordion
              key={module.id}
              module={module}
              isExpanded={expandedModule === module.id}
              onToggle={() => toggleModule(module.id)}
              onLessonPress={(lessonId) =>
                navigation.navigate('Lesson', { courseId, lessonId })
              }
            />
          ))}
        </View>

        {instructor && (
          <View style={styles.instructorCard}>
            <Image source={{ uri: instructor.avatar }} style={styles.instructorAvatar} />
            <Text style={styles.instructorName}>{instructor.name}</Text>
            <Text style={styles.instructorTitle}>{instructor.title}</Text>
            <Text style={styles.instructorBio}>{instructor.bio}</Text>
            <View style={styles.instructorStats}>
              <View style={styles.instructorStat}>
                <Text style={styles.instructorStatValue}>{instructor.students}</Text>
                <Text style={styles.instructorStatLabel}>Students</Text>
              </View>
              <View style={styles.instructorStat}>
                <Text style={styles.instructorStatValue}>{instructor.courses}</Text>
                <Text style={styles.instructorStatLabel}>Courses</Text>
              </View>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.includesTitle}>Course Includes</Text>
          {course.includes.map((item, index) => (
            <View key={index} style={styles.includeItem}>
              <MaterialCommunityIcons
                name={getIncludeIcon(index)}
                size={20}
                color={colors.textWhite}
              />
              <Text style={styles.includeText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, spacing.base) + spacing.sm }]}>
        {enrolled ? (
          <>
            <View style={styles.footerProgress}>
              <Text style={styles.footerProgressLabel}>Overall Progress</Text>
              <Text style={styles.footerProgressValue}>{course.overallProgress}%</Text>
            </View>
            <ProgressBar
              progress={course.overallProgress}
              height={6}
              fillColor={colors.accentSoft}
              style={styles.footerBar}
            />
            <PrimaryButton
              title="Continue Learning"
              onPress={() =>
                navigation.navigate('Lesson', {
                  courseId,
                  lessonId: 'lesson-4',
                })
              }
              icon={
                <MaterialCommunityIcons name="play-circle" size={20} color={colors.textDark} />
              }
              style={styles.continueButton}
            />
          </>
        ) : (
          <>
            <View style={styles.footerPriceRow}>
              <View>
                <Text style={styles.footerPriceLabel}>Course Price</Text>
                <Text style={styles.footerPriceValue}>${course.price.toFixed(2)}</Text>
              </View>
              {course.originalPrice && (
                <Text style={styles.footerOriginalPrice}>
                  ${course.originalPrice.toFixed(2)}
                </Text>
              )}
            </View>
            <PrimaryButton
              title="ENROLL NOW"
              onPress={() => navigation.navigate('Enroll', { courseId })}
              icon={
                <MaterialCommunityIcons name="school" size={20} color={colors.textDark} />
              }
              style={styles.continueButton}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

function CurriculumAccordion({
  module,
  isExpanded,
  onToggle,
  onLessonPress,
}: {
  module: CurriculumModule;
  isExpanded: boolean;
  onToggle: () => void;
  onLessonPress: (lessonId: string) => void;
}) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.moduleCard}>
      <Pressable style={styles.moduleHeader} onPress={onToggle}>
        <View style={[styles.moduleNumber, isExpanded && styles.moduleNumberActive]}>
          <Text style={styles.moduleNumberText}>
            {String(module.number).padStart(2, '0')}
          </Text>
        </View>
        <View style={styles.moduleInfo}>
          <Text style={styles.moduleTitle}>{module.title}</Text>
          <Text style={styles.moduleSubtitle}>{module.subtitle}</Text>
        </View>
        <MaterialCommunityIcons
          name={isExpanded ? 'chevron-up' : 'chevron-down'}
          size={22}
          color={colors.textSecondary}
        />
      </Pressable>
      {isExpanded && (
        <View style={styles.lessonsList}>
          {module.lessons.map((lesson) => (
            <LessonItem
              key={lesson.id}
              title={lesson.title}
              duration={lesson.duration}
              isCompleted={lesson.isCompleted}
              onPress={() => onLessonPress(lesson.id)}
            />
          ))}
        </View>
      )}
    </View>
  );
}

function MetaItem({
  icon,
  text,
}: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  text: string;
}) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.metaItem}>
      <MaterialCommunityIcons name={icon} size={16} color={colors.textSecondary} />
      <Text style={styles.metaText}>{text}</Text>
    </View>
  );
}

function formatReviews(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
  return count.toString();
}

function getIncludeIcon(index: number): keyof typeof MaterialCommunityIcons.glyphMap {
  const icons: (keyof typeof MaterialCommunityIcons.glyphMap)[] = [
    'file-document-outline',
    'help-circle-outline',
    'certificate-outline',
  ];
  return icons[index] ?? 'check-circle-outline';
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
      flexGrow: 1,
    },
    errorText: {
      ...typography.body,
      textAlign: 'center',
      marginTop: spacing.xxxl,
    },
    heroContainer: {
      height: 260,
      position: 'relative',
      marginBottom: spacing.lg,
    },
    heroImage: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    heroOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: colors.overlay,
    },
    statusBadge: {
      position: 'absolute',
      top: spacing.base,
      left: spacing.lg,
    },
    ratingBadge: {
      position: 'absolute',
      top: spacing.base,
      right: spacing.lg,
    },
    ratingText: {
      ...typography.bodySmall,
      color: colors.textWhite,
      fontWeight: '600',
    },
    playButton: {
      position: 'absolute',
      top: '35%',
      alignSelf: 'center',
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: colors.overlayLight,
      alignItems: 'center',
      justifyContent: 'center',
      left: '50%',
      marginLeft: -32,
    },
    heroTitle: {
      ...typography.h2,
      fontSize: 20,
      position: 'absolute',
      bottom: spacing.base,
      left: spacing.lg,
      right: spacing.lg,
      lineHeight: 26,
    },
    section: {
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.xl,
    },
    sectionTitle: {
      ...typography.h3,
      fontSize: 18,
      marginBottom: spacing.md,
    },
    aboutText: {
      ...typography.body,
      marginBottom: spacing.base,
    },
    metaRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.base,
    },
    metaItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    metaText: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },
    moduleCard: {
      backgroundColor: colors.cardDark,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      marginBottom: spacing.md,
      overflow: 'hidden',
    },
    moduleHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: spacing.base,
      gap: spacing.md,
    },
    moduleNumber: {
      width: 36,
      height: 36,
      borderRadius: radius.sm,
      backgroundColor: colors.badgeGrey,
      alignItems: 'center',
      justifyContent: 'center',
    },
    moduleNumberActive: {
      backgroundColor: colors.primary,
    },
    moduleNumberText: {
      ...typography.bodySmall,
      color: colors.textWhite,
      fontWeight: '700',
    },
    moduleInfo: {
      flex: 1,
    },
    moduleTitle: {
      ...typography.body,
      color: colors.textWhite,
      fontWeight: '600',
    },
    moduleSubtitle: {
      ...typography.caption,
      marginTop: 2,
    },
    lessonsList: {
      paddingHorizontal: spacing.base,
      paddingBottom: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.borderSubtle,
    },
    instructorCard: {
      backgroundColor: colors.cardDark,
      borderRadius: radius.lg,
      padding: spacing.lg,
      marginHorizontal: spacing.lg,
      marginBottom: spacing.xl,
      alignItems: 'center',
      ...shadows.card,
    },
    instructorAvatar: {
      width: 80,
      height: 80,
      borderRadius: 40,
      borderWidth: 2,
      borderColor: colors.primaryLight,
      marginBottom: spacing.md,
    },
    instructorName: {
      ...typography.h3,
      fontSize: 18,
      marginBottom: spacing.xs,
    },
    instructorTitle: {
      ...typography.bodySmall,
      color: colors.accentSoft,
      marginBottom: spacing.md,
    },
    instructorBio: {
      ...typography.body,
      textAlign: 'center',
      marginBottom: spacing.base,
    },
    instructorStats: {
      flexDirection: 'row',
      gap: spacing.xxxl,
    },
    instructorStat: {
      alignItems: 'center',
    },
    instructorStatValue: {
      ...typography.h4,
      color: colors.textWhite,
    },
    instructorStatLabel: {
      ...typography.caption,
      color: colors.textMuted,
    },
    includesTitle: {
      ...typography.body,
      color: colors.textSecondary,
      marginBottom: spacing.base,
    },
    includeItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      marginBottom: spacing.md,
    },
    includeText: {
      ...typography.body,
      color: colors.textWhite,
    },
    footer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: colors.background,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.base,
      borderTopWidth: 1,
      borderTopColor: colors.borderSubtle,
      elevation: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
    },
    footerProgress: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.sm,
    },
    footerProgressLabel: {
      ...typography.bodySmall,
      color: colors.textWhite,
    },
    footerProgressValue: {
      ...typography.bodySmall,
      color: colors.textWhite,
      fontWeight: '600',
    },
    footerBar: {
      marginBottom: spacing.base,
    },
    footerPriceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: spacing.base,
    },
    footerPriceLabel: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    footerPriceValue: {
      ...typography.h3,
      fontSize: 22,
      color: colors.primary,
    },
    footerOriginalPrice: {
      ...typography.bodySmall,
      textDecorationLine: 'line-through',
      color: colors.textMuted,
    },
    continueButton: {
      backgroundColor: colors.accentSoft,
    },
  });
