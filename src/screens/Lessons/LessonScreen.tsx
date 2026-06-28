import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenHeader } from '../../components/common/ScreenHeader';
import { ProgressBar } from '../../components/common/ProgressBar';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { getLessonById, profile } from '../../data';
import { navigateToProfile } from '../../utils/navigation';
import { radius, spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { LessonTab, RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Lesson'>;

const TABS: LessonTab[] = ['Overview', 'Notes', 'Resources', 'Discussion'];

export function LessonScreen({ navigation, route }: Props) {
  const { lessonId } = route.params;
  const lesson = getLessonById(lessonId);
  const [activeTab, setActiveTab] = useState<LessonTab>('Notes');
  const [scratchpad, setScratchpad] = useState('');
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const bottomBarHeight = 72 + insets.bottom;

  if (!lesson) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Lesson not found</Text>
      </SafeAreaView>
    );
  }

  const resourcesLabel = `Resources (${lesson.resourcesCount})`;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="Lumina Learning"
        showBack
        avatarUri={profile.avatar}
        onBackPress={() => navigation.goBack()}
        onAvatarPress={() => navigateToProfile(navigation)}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomBarHeight }]}
      >
        <View style={styles.videoContainer}>
          <Image source={{ uri: lesson.videoThumbnail }} style={styles.videoThumbnail} />
          <Pressable style={styles.playButton}>
            <MaterialCommunityIcons name="play" size={28} color={colors.textDark} />
          </Pressable>
        </View>

        <View style={styles.moduleRow}>
          <MaterialCommunityIcons name="crown" size={16} color={colors.primaryLight} />
          <Text style={styles.moduleText}>{lesson.moduleTitle}</Text>
        </View>

        <Text style={styles.lessonTitle}>{lesson.title}</Text>

        <View style={styles.tabs}>
          {TABS.map((tab) => {
            const label = tab === 'Resources' ? resourcesLabel : tab;
            const isActive = activeTab === tab;
            return (
              <Pressable key={tab} style={styles.tab} onPress={() => setActiveTab(tab)}>
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  {label}
                </Text>
                {isActive && <View style={styles.tabIndicator} />}
              </Pressable>
            );
          })}
        </View>

        {activeTab === 'Notes' && (
          <View style={styles.notesCard}>
            <View style={styles.notesHeader}>
              <Text style={styles.notesTitle}>Session Notes</Text>
              <Pressable style={styles.editButton}>
                <MaterialCommunityIcons name="pencil" size={14} color={colors.textWhite} />
                <Text style={styles.editText}>Edit Notes</Text>
              </Pressable>
            </View>

            {lesson.notes.paragraphs.map((paragraph, index) => (
              <Text key={index} style={styles.noteParagraph}>
                {renderHighlightedText(paragraph, lesson.notes.highlights, styles.highlight)}
              </Text>
            ))}

            <View style={styles.keyTakeaway}>
              <Text style={styles.keyTakeawayTitle}>Key Takeaway:</Text>
              <Text style={styles.keyTakeawayText}>{lesson.notes.keyTakeaway}</Text>
            </View>

            <Text style={styles.stepsTitle}>Technical Implementation Steps:</Text>
            {lesson.notes.implementationSteps.map((step, index) => (
              <View key={index} style={styles.stepItem}>
                <View style={styles.stepBullet} />
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}

            <View style={styles.calloutBest}>
              <MaterialCommunityIcons name="lightbulb-outline" size={20} color={colors.primaryLight} />
              <View style={styles.calloutContent}>
                <Text style={styles.calloutTitleBest}>Best Practice</Text>
                <Text style={styles.calloutText}>{lesson.notes.bestPractice}</Text>
              </View>
            </View>

            <View style={styles.calloutMistake}>
              <MaterialCommunityIcons name="alert-outline" size={20} color={colors.warning} />
              <View style={styles.calloutContent}>
                <Text style={styles.calloutTitleMistake}>Common Mistake</Text>
                <Text style={styles.calloutText}>{lesson.notes.commonMistake}</Text>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'Overview' && (
          <View style={styles.notesCard}>
            <Text style={styles.noteParagraph}>
              This lesson covers microservices orchestration patterns and best practices for building scalable distributed systems.
            </Text>
          </View>
        )}

        {activeTab === 'Resources' && (
          <View style={styles.notesCard}>
            <Text style={styles.noteParagraph}>
              {lesson.resourcesCount} downloadable resources available for this lesson.
            </Text>
          </View>
        )}

        {activeTab === 'Discussion' && (
          <View style={styles.notesCard}>
            <Text style={styles.noteParagraph}>
              Join the discussion with fellow learners about this lesson topic.
            </Text>
          </View>
        )}

        <Text style={styles.scratchpadLabel}>Quick Scratchpad</Text>
        <TextInput
          style={styles.scratchpadInput}
          placeholder="Type a quick note here..."
          placeholderTextColor={colors.textMuted}
          value={scratchpad}
          onChangeText={setScratchpad}
          multiline
        />
        <PrimaryButton title="Save Fragment" onPress={() => {}} style={styles.saveButton} />

        <View style={styles.progressCard}>
          <Text style={styles.progressCardLabel}>COURSE PROGRESS</Text>
          <View style={styles.progressCardHeader}>
            <Text style={styles.progressPercent}>{lesson.courseProgress}%</Text>
            <Text style={styles.lessonsCount}>
              {lesson.lessonsCompleted}/{lesson.totalLessons} Lessons
            </Text>
          </View>
          <ProgressBar progress={lesson.courseProgress} height={8} />
        </View>

        <Text style={styles.nextUpLabel}>NEXT UP</Text>
        <View style={styles.nextUpCard}>
          <Image
            source={{ uri: lesson.nextLesson.thumbnail }}
            style={styles.nextUpThumbnail}
          />
          <View style={styles.nextUpContent}>
            <Text style={styles.nextUpTitle}>{lesson.nextLesson.title}</Text>
            <Text style={styles.nextUpMeta}>
              {lesson.nextLesson.duration} • {lesson.nextLesson.type}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
        <Pressable style={styles.navButton}>
          <MaterialCommunityIcons name="chevron-left" size={28} color={colors.textSecondary} />
        </Pressable>
        <PrimaryButton
          title="Mark Lesson Complete"
          onPress={() => navigation.goBack()}
          icon={
            <MaterialCommunityIcons name="check-circle-outline" size={20} color={colors.textDark} />
          }
          style={styles.completeButton}
        />
        <Pressable style={styles.navButton}>
          <MaterialCommunityIcons name="chevron-right" size={28} color={colors.textSecondary} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function renderHighlightedText(
  text: string,
  highlights: { term: string; text: string }[],
  highlightStyle: TextStyle
): React.ReactNode {
  let result: React.ReactNode[] = [text];
  highlights.forEach((highlight) => {
    const parts = text.split(highlight.term);
    if (parts.length > 1) {
      result = [];
      parts.forEach((part, i) => {
        if (part) result.push(part);
        if (i < parts.length - 1) {
          result.push(
            <Text key={`${highlight.term}-${i}`} style={highlightStyle}>
              {highlight.term}
            </Text>
          );
        }
      });
    }
  });
  return <Text>{result}</Text>;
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
      backgroundColor: colors.backgroundDeep,
    },
    scrollContent: {
      paddingHorizontal: spacing.lg,
    },
    errorText: {
      ...typography.body,
      textAlign: 'center',
      marginTop: spacing.xxxl,
    },
    videoContainer: {
      height: 200,
      borderRadius: radius.lg,
      overflow: 'hidden',
      marginBottom: spacing.base,
      position: 'relative',
    },
    videoThumbnail: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    playButton: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      marginTop: -28,
      marginLeft: -28,
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
      opacity: 0.9,
    },
    moduleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      marginBottom: spacing.sm,
    },
    moduleText: {
      ...typography.bodySmall,
      color: colors.primaryLight,
    },
    lessonTitle: {
      ...typography.h2,
      fontSize: 22,
      marginBottom: spacing.lg,
    },
    tabs: {
      flexDirection: 'row',
      marginBottom: spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: colors.borderSubtle,
    },
    tab: {
      paddingBottom: spacing.md,
      marginRight: spacing.lg,
      position: 'relative',
    },
    tabText: {
      ...typography.bodySmall,
      color: colors.textMuted,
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
      height: 2,
      backgroundColor: colors.textWhite,
    },
    notesCard: {
      backgroundColor: colors.cardNotes,
      borderRadius: radius.lg,
      padding: spacing.lg,
      marginBottom: spacing.lg,
    },
    notesHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.base,
    },
    notesTitle: {
      ...typography.h4,
    },
    editButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      backgroundColor: colors.iconBg,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radius.sm,
    },
    editText: {
      ...typography.caption,
      color: colors.textWhite,
    },
    noteParagraph: {
      ...typography.body,
      color: colors.textGrey,
      marginBottom: spacing.base,
    },
    highlight: {
      color: colors.primaryLight,
      fontWeight: '700',
    },
    keyTakeaway: {
      borderLeftWidth: 3,
      borderLeftColor: colors.primaryLight,
      paddingLeft: spacing.base,
      marginBottom: spacing.lg,
      marginTop: spacing.sm,
    },
    keyTakeawayTitle: {
      ...typography.body,
      color: colors.textWhite,
      fontWeight: '700',
      marginBottom: spacing.xs,
    },
    keyTakeawayText: {
      ...typography.bodySmall,
      color: colors.textGrey,
    },
    stepsTitle: {
      ...typography.body,
      color: colors.textWhite,
      fontWeight: '700',
      marginBottom: spacing.md,
    },
    stepItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: spacing.sm,
      gap: spacing.sm,
    },
    stepBullet: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: colors.primaryLight,
      marginTop: 7,
    },
    stepText: {
      ...typography.bodySmall,
      color: colors.textGrey,
      flex: 1,
    },
    calloutBest: {
      flexDirection: 'row',
      backgroundColor: colors.infoBg,
      borderRadius: radius.md,
      padding: spacing.base,
      marginTop: spacing.base,
      gap: spacing.md,
      borderWidth: 1,
      borderColor: colors.primaryLight,
    },
    calloutMistake: {
      flexDirection: 'row',
      backgroundColor: colors.warningBg,
      borderRadius: radius.md,
      padding: spacing.base,
      marginTop: spacing.md,
      gap: spacing.md,
      borderWidth: 1,
      borderColor: colors.warning,
    },
    calloutContent: {
      flex: 1,
    },
    calloutTitleBest: {
      ...typography.bodySmall,
      color: colors.primaryLight,
      fontWeight: '700',
      marginBottom: spacing.xs,
    },
    calloutTitleMistake: {
      ...typography.bodySmall,
      color: colors.warning,
      fontWeight: '700',
      marginBottom: spacing.xs,
    },
    calloutText: {
      ...typography.bodySmall,
      color: colors.textWhite,
    },
    scratchpadLabel: {
      ...typography.bodySmall,
      color: colors.textGrey,
      marginBottom: spacing.sm,
    },
    scratchpadInput: {
      backgroundColor: colors.cardNotes,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      padding: spacing.base,
      minHeight: 80,
      ...typography.body,
      color: colors.textPrimary,
      textAlignVertical: 'top',
      marginBottom: spacing.base,
    },
    saveButton: {
      marginBottom: spacing.xl,
    },
    progressCard: {
      backgroundColor: colors.cardNotes,
      borderRadius: radius.lg,
      padding: spacing.lg,
      marginBottom: spacing.lg,
    },
    progressCardLabel: {
      ...typography.labelUpper,
      marginBottom: spacing.sm,
    },
    progressCardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    progressPercent: {
      ...typography.h1,
      fontSize: 28,
    },
    lessonsCount: {
      ...typography.bodySmall,
      color: colors.textGrey,
    },
    nextUpLabel: {
      ...typography.labelUpper,
      marginBottom: spacing.md,
    },
    nextUpCard: {
      flexDirection: 'row',
      backgroundColor: colors.cardNotes,
      borderRadius: radius.lg,
      padding: spacing.md,
      gap: spacing.md,
      marginBottom: spacing.lg,
    },
    nextUpThumbnail: {
      width: 80,
      height: 56,
      borderRadius: radius.sm,
      resizeMode: 'cover',
    },
    nextUpContent: {
      flex: 1,
      justifyContent: 'center',
    },
    nextUpTitle: {
      ...typography.body,
      color: colors.textWhite,
      fontWeight: '600',
      marginBottom: spacing.xxs,
    },
    nextUpMeta: {
      ...typography.caption,
      color: colors.textGrey,
    },
    bottomBar: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.backgroundDeep,
      paddingHorizontal: spacing.base,
      paddingVertical: spacing.md,
      borderTopWidth: 1,
      borderTopColor: colors.borderSubtle,
      gap: spacing.sm,
    },
    navButton: {
      padding: spacing.sm,
    },
    completeButton: {
      flex: 1,
      backgroundColor: colors.primary,
    },
  });
