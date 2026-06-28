import { Image, StyleSheet, Text, View } from 'react-native';
import { useEffect } from 'react';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { SecondaryButton } from '../../components/buttons/SecondaryButton';
import { useEnrollment } from '../../context/EnrollmentContext';
import { getCourseById } from '../../data';
import { radius, spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'EnrollmentSuccess'>;

export function EnrollmentSuccessScreen({ navigation, route }: Props) {
  const { courseId } = route.params;
  const course = getCourseById(courseId);
  const { enrollCourse } = useEnrollment();
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    enrollCourse(courseId);
  }, [courseId, enrollCourse]);

  if (!course) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Course not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.content, { paddingBottom: insets.bottom + spacing.xl }]}>
        <View style={styles.iconCircle}>
          <MaterialCommunityIcons name="check-circle" size={64} color={colors.primary} />
        </View>

        <Text style={styles.title}>Enrollment Successful!</Text>
        <Text style={styles.subtitle}>
          You are now enrolled in{'\n'}
          <Text style={styles.courseName}>{course.title}</Text>
        </Text>

        <View style={styles.coursePreview}>
          <Image source={{ uri: course.image }} style={styles.courseImage} />
          <View style={styles.courseMeta}>
            <Text style={styles.category}>{course.categoryLabel}</Text>
            <Text style={styles.courseTitle} numberOfLines={2}>{course.title}</Text>
            <View style={styles.detailRow}>
              <MaterialCommunityIcons name="clock-outline" size={14} color={colors.textMuted} />
              <Text style={styles.detailText}>{course.duration}</Text>
              <MaterialCommunityIcons name="chart-bar" size={14} color={colors.textMuted} />
              <Text style={styles.detailText}>{course.level}</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoBox}>
          <MaterialCommunityIcons name="information-outline" size={20} color={colors.primaryLight} />
          <Text style={styles.infoText}>
            Your course is ready. Start learning now or find it anytime in My Learning.
          </Text>
        </View>

        <PrimaryButton
          title="START LEARNING"
          onPress={() =>
            navigation.replace('CourseDetails', { courseId })
          }
          icon={
            <MaterialCommunityIcons name="play-circle" size={20} color={colors.textDark} />
          }
          style={styles.primaryButton}
        />

        <SecondaryButton
          title="Go to My Learning"
          onPress={() => {
            navigation.navigate('Main', { screen: 'MyLearning' });
          }}
          style={styles.secondaryButton}
        />
      </View>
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
    content: {
      flex: 1,
      paddingHorizontal: spacing.lg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    errorText: {
      ...typography.body,
      textAlign: 'center',
      marginTop: spacing.xxxl,
    },
    iconCircle: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: colors.infoBg,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.xl,
    },
    title: {
      ...typography.h1,
      fontSize: 26,
      textAlign: 'center',
      marginBottom: spacing.md,
    },
    subtitle: {
      ...typography.body,
      textAlign: 'center',
      marginBottom: spacing.xl,
      lineHeight: 24,
    },
    courseName: {
      color: colors.primaryLight,
      fontWeight: '700',
    },
    coursePreview: {
      flexDirection: 'row',
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      overflow: 'hidden',
      width: '100%',
      marginBottom: spacing.lg,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    courseImage: {
      width: 100,
      height: 100,
      resizeMode: 'cover',
    },
    courseMeta: {
      flex: 1,
      padding: spacing.md,
      justifyContent: 'center',
    },
    category: {
      ...typography.labelUpper,
      fontSize: 9,
      color: colors.primaryLight,
      marginBottom: spacing.xxs,
    },
    courseTitle: {
      ...typography.body,
      color: colors.textWhite,
      fontWeight: '600',
      marginBottom: spacing.sm,
    },
    detailRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    detailText: {
      ...typography.caption,
      marginRight: spacing.sm,
    },
    infoBox: {
      flexDirection: 'row',
      backgroundColor: colors.infoBg,
      borderRadius: radius.md,
      padding: spacing.base,
      gap: spacing.md,
      width: '100%',
      marginBottom: spacing.xl,
      borderWidth: 1,
      borderColor: colors.primaryLight,
    },
    infoText: {
      ...typography.bodySmall,
      color: colors.textPrimary,
      flex: 1,
      lineHeight: 20,
    },
    primaryButton: {
      width: '100%',
      marginBottom: spacing.md,
    },
    secondaryButton: {
      width: '100%',
    },
  });
