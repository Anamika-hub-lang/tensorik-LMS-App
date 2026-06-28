import { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenHeader } from '../../components/common/ScreenHeader';
import { SearchBar } from '../../components/inputs/SearchBar';
import { CategoryChip } from '../../components/common/CategoryChip';
import { CourseCard } from '../../components/cards/CourseCard';
import { useEnrollment } from '../../context/EnrollmentContext';
import { EmptyState } from '../../components/loaders/LoadingState';
import { useAppHeader } from '../../hooks/useAppHeader';
import { useScrollBottomPadding } from '../../hooks/useScrollBottomPadding';
import { categories, courses, profile } from '../../data';
import { spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { MainTabParamList, RootStackParamList } from '../../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Courses'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function CoursesScreen({ navigation }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const { getHeaderProps } = useAppHeader();
  const headerProps = getHeaderProps(navigation);
  const scrollBottomPadding = useScrollBottomPadding(spacing.xl);
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const { isEnrolled } = useEnrollment();

  const filteredCourses = useMemo(() => {
    let result = courses;
    if (activeCategory !== 'all') {
      result = result.filter((c) => c.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.description.toLowerCase().includes(query) ||
          c.categoryLabel.toLowerCase().includes(query)
      );
    }
    return result;
  }, [activeCategory, searchQuery]);

  const filterChips = categories.filter((c) =>
    ['all', 'data-science', 'ui-ux'].includes(c.id)
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.headerArea}>
        <ScreenHeader
          title="Lumina Learning"
          avatarUri={profile.avatar}
          {...headerProps}
        />
        <View style={styles.searchContainer}>
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {filterChips.map((cat) => (
            <CategoryChip
              key={cat.id}
              label={cat.name}
              isActive={activeCategory === cat.id}
              onPress={() => setActiveCategory(cat.id)}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>Explore Courses</Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>
            Showing {filteredCourses.length} results in trending technology
          </Text>
          <View style={styles.sortRow}>
            <MaterialCommunityIcons name="tune-variant" size={14} color={colors.textMuted} />
            <Text style={styles.sortText}>Sort by: Featured</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContent, { paddingBottom: scrollBottomPadding }]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            title="No courses found"
            message="Try adjusting your search or filters"
            icon="magnify"
          />
        }
        renderItem={({ item }) => (
          <CourseCard
            course={{ ...item, isEnrolled: isEnrolled(item.id) || !!item.isEnrolled }}
            onPress={() => navigation.navigate('CourseDetails', { courseId: item.id })}
            onEnrollPress={() => {
              if (isEnrolled(item.id) || item.isEnrolled) {
                navigation.navigate('CourseDetails', { courseId: item.id });
              } else {
                navigation.navigate('Enroll', { courseId: item.id });
              }
            }}
          />
        )}
      />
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
      backgroundColor: colors.backgroundAlt,
    },
    headerArea: {
      paddingBottom: spacing.sm,
    },
    searchContainer: {
      paddingHorizontal: spacing.lg,
      marginBottom: spacing.base,
    },
    chipsRow: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.sm,
    },
    listHeader: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.base,
      paddingBottom: spacing.sm,
    },
    sectionTitle: {
      ...typography.h2,
      marginBottom: spacing.sm,
    },
    metaRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    metaText: {
      ...typography.caption,
      flex: 1,
    },
    sortRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    sortText: {
      ...typography.caption,
      color: colors.textSecondary,
    },
    listContent: {
      paddingHorizontal: spacing.lg,
    },
  });
