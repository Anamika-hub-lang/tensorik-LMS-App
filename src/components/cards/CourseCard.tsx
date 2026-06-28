import { Image, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Badge } from '../common/Badge';
import { radius, shadows, spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { Course } from '../../types';

interface CourseCardProps {
  course: Course;
  onPress?: () => void;
  onEnrollPress?: () => void;
  variant?: 'list' | 'recommended' | 'compact';
  style?: ViewStyle;
}

export function CourseCard({
  course,
  onPress,
  onEnrollPress,
  variant = 'list',
  style,
}: CourseCardProps) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const isEnrolled = course.isEnrolled;

  if (variant === 'recommended') {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [styles.recommendedCard, pressed && styles.pressed, style]}>
        <View style={styles.recommendedImageContainer}>
          <Image source={{ uri: course.image }} style={styles.recommendedImage} />
          <View style={styles.levelBadge}>
            <Badge label={course.level} variant="level" />
          </View>
        </View>
        <View style={styles.recommendedContent}>
          <Text style={styles.recommendedTitle} numberOfLines={2}>{course.title}</Text>
          <View style={styles.ratingRow}>
            <MaterialCommunityIcons name="star" size={14} color={colors.star} />
            <Text style={styles.ratingText}>
              {course.rating} ({formatReviews(course.reviewCount)} reviews)
            </Text>
          </View>
          <View style={styles.recommendedFooter}>
            <Text style={styles.price}>${course.price.toFixed(2)}</Text>
            {isEnrolled ? (
              <Pressable onPress={onEnrollPress} style={styles.recommendedEnrollBtn}>
                <Text style={styles.recommendedEnrollText}>View Course</Text>
              </Pressable>
            ) : (
              <Pressable onPress={onEnrollPress} style={styles.recommendedEnrollBtnPrimary}>
                <Text style={styles.recommendedEnrollTextPrimary}>Enroll Now</Text>
              </Pressable>
            )}
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed, style]}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: course.image }} style={styles.image} />
        {course.isBestSeller && (
          <View style={styles.bestSellerBadge}>
            <Badge label="Best Seller" />
          </View>
        )}
        <Pressable style={styles.bookmarkButton}>
          <MaterialCommunityIcons name="bookmark-outline" size={20} color={colors.textWhite} />
        </Pressable>
      </View>
      <View style={styles.content}>
        <View style={styles.contentHeader}>
          <Text style={styles.category}>{course.categoryLabel}</Text>
          <View style={styles.ratingBadge}>
            <MaterialCommunityIcons name="star" size={12} color={colors.star} />
            <Text style={styles.ratingValue}>{course.rating}</Text>
          </View>
        </View>
        <Text style={styles.title} numberOfLines={2}>{course.title}</Text>
        <Text style={styles.description} numberOfLines={2}>{course.description}</Text>
        <View style={styles.footer}>
          <View style={styles.priceRow}>
            <Text style={styles.price}>${course.price.toFixed(2)}</Text>
            {course.originalPrice && (
              <Text style={styles.originalPrice}>${course.originalPrice.toFixed(2)}</Text>
            )}
          </View>
          <Pressable
            onPress={(e) => {
              e?.stopPropagation?.();
              onEnrollPress?.();
            }}
            style={[styles.actionButton, isEnrolled && styles.detailsButton]}
          >
            <Text style={[styles.actionText, isEnrolled && styles.detailsText]}>
              {isEnrolled ? 'Details' : 'Enroll Now'}
            </Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

function formatReviews(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
  return count.toString();
}

const createStyles = ({
  colors,
  typography,
}: {
  colors: import('../../theme/palettes').ColorPalette;
  typography: import('../../theme/typography').Typography;
}) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.cardAlt,
      borderRadius: radius.lg,
      marginBottom: spacing.base,
      overflow: 'hidden',
      ...shadows.card,
    },
    recommendedCard: {
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      marginBottom: spacing.base,
      overflow: 'hidden',
      ...shadows.card,
    },
    pressed: {
      opacity: 0.95,
    },
    imageContainer: {
      position: 'relative',
    },
    image: {
      width: '100%',
      height: 180,
      resizeMode: 'cover',
    },
    recommendedImageContainer: {
      position: 'relative',
    },
    recommendedImage: {
      width: '100%',
      height: 160,
      resizeMode: 'cover',
    },
    levelBadge: {
      position: 'absolute',
      top: spacing.sm,
      right: spacing.sm,
    },
    bestSellerBadge: {
      position: 'absolute',
      top: spacing.sm,
      left: spacing.sm,
    },
    bookmarkButton: {
      position: 'absolute',
      top: spacing.sm,
      right: spacing.sm,
      backgroundColor: colors.overlay,
      borderRadius: radius.sm,
      padding: spacing.xs,
    },
    content: {
      padding: spacing.base,
    },
    recommendedContent: {
      padding: spacing.base,
    },
    contentHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.xs,
    },
    category: {
      ...typography.labelUpper,
      color: colors.primaryLight,
      fontSize: 10,
    },
    ratingBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
    },
    ratingValue: {
      ...typography.caption,
      color: colors.textSecondary,
      fontWeight: '600',
    },
    title: {
      ...typography.h4,
      fontSize: 16,
      marginBottom: spacing.xs,
    },
    recommendedTitle: {
      ...typography.h4,
      fontSize: 16,
      marginBottom: spacing.sm,
    },
    description: {
      ...typography.bodySmall,
      marginBottom: spacing.base,
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    recommendedFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: spacing.sm,
    },
    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    price: {
      ...typography.h4,
      fontSize: 16,
      color: colors.textWhite,
    },
    originalPrice: {
      ...typography.bodySmall,
      textDecorationLine: 'line-through',
      color: colors.textMuted,
    },
    actionButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: spacing.base,
      paddingVertical: spacing.sm,
      borderRadius: radius.full,
    },
    detailsButton: {
      backgroundColor: colors.transparent,
      borderWidth: 1,
      borderColor: colors.borderLight,
    },
    actionText: {
      ...typography.caption,
      color: colors.textWhite,
      fontWeight: '600',
    },
    detailsText: {
      color: colors.textSecondary,
    },
    recommendedEnrollBtn: {
      paddingHorizontal: spacing.base,
      paddingVertical: spacing.sm,
      borderRadius: radius.full,
      borderWidth: 1,
      borderColor: colors.borderLight,
    },
    recommendedEnrollText: {
      ...typography.caption,
      color: colors.textSecondary,
      fontWeight: '600',
    },
    recommendedEnrollBtnPrimary: {
      backgroundColor: colors.primary,
      paddingHorizontal: spacing.base,
      paddingVertical: spacing.sm,
      borderRadius: radius.full,
    },
    recommendedEnrollTextPrimary: {
      ...typography.caption,
      color: colors.textWhite,
      fontWeight: '600',
    },
    ratingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    ratingText: {
      ...typography.caption,
      color: colors.textSecondary,
    },
  });
