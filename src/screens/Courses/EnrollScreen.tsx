import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useState } from 'react';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenHeader } from '../../components/common/ScreenHeader';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { TextInputField } from '../../components/inputs/TextInput';
import { Badge } from '../../components/common/Badge';
import { useEnrollment } from '../../context/EnrollmentContext';
import { getCourseById, getInstructorById, profile } from '../../data';
import { navigateToProfile } from '../../utils/navigation';
import { radius, shadows, spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Enroll'>;
type PaymentMethod = 'card' | 'paypal' | 'upi';

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; icon: keyof typeof MaterialCommunityIcons.glyphMap }[] = [
  { id: 'card', label: 'Credit / Debit Card', icon: 'credit-card-outline' },
  { id: 'paypal', label: 'PayPal', icon: 'cash-multiple' },
  { id: 'upi', label: 'UPI / Wallet', icon: 'wallet-outline' },
];

const INCLUDES = [
  'Full lifetime access',
  'Certificate of completion',
  'Downloadable resources',
  'Mobile & desktop access',
];

export function EnrollScreen({ navigation, route }: Props) {
  const { courseId } = route.params;
  const course = getCourseById(courseId);
  const instructor = course ? getInstructorById(course.instructorId) : undefined;
  const { isEnrolled } = useEnrollment();
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);
  const insets = useSafeAreaInsets();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [coupon, setCoupon] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!course) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Course not found</Text>
      </SafeAreaView>
    );
  }

  if (isEnrolled(courseId)) {
    navigation.replace('CourseDetails', { courseId });
    return null;
  }

  const discount = course.originalPrice
    ? course.originalPrice - course.price
    : 0;
  const total = course.price;

  const handleEnroll = () => {
    if (!agreedTerms) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('EnrollmentSuccess', { courseId });
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="Enroll in Course"
        showBack
        avatarUri={profile.avatar}
        variant="detail"
        onBackPress={() => navigation.goBack()}
        onAvatarPress={() => navigateToProfile(navigation)}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: 120 + insets.bottom },
          ]}
        >
          <View style={styles.courseCard}>
            <Image source={{ uri: course.image }} style={styles.courseImage} />
            <View style={styles.courseInfo}>
              <Text style={styles.category}>{course.categoryLabel}</Text>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <View style={styles.metaRow}>
                <Badge label={course.level} variant="grey" />
                <View style={styles.ratingRow}>
                  <MaterialCommunityIcons name="star" size={14} color={colors.star} />
                  <Text style={styles.ratingText}>{course.rating}</Text>
                </View>
              </View>
              {instructor && (
                <View style={styles.instructorRow}>
                  <Image source={{ uri: instructor.avatar }} style={styles.instructorAvatar} />
                  <View>
                    <Text style={styles.instructorName}>{instructor.name}</Text>
                    <Text style={styles.instructorTitle}>{instructor.title}</Text>
                  </View>
                </View>
              )}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>What's Included</Text>
            {INCLUDES.map((item) => (
              <View key={item} style={styles.includeRow}>
                <MaterialCommunityIcons name="check-circle" size={18} color={colors.primary} />
                <Text style={styles.includeText}>{item}</Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Payment Method</Text>
            {PAYMENT_OPTIONS.map((option) => (
              <Pressable
                key={option.id}
                style={[
                  styles.paymentOption,
                  paymentMethod === option.id && styles.paymentOptionActive,
                ]}
                onPress={() => setPaymentMethod(option.id)}
              >
                <MaterialCommunityIcons
                  name={option.icon}
                  size={22}
                  color={paymentMethod === option.id ? colors.primary : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.paymentLabel,
                    paymentMethod === option.id && styles.paymentLabelActive,
                  ]}
                >
                  {option.label}
                </Text>
                <View
                  style={[
                    styles.radio,
                    paymentMethod === option.id && styles.radioActive,
                  ]}
                >
                  {paymentMethod === option.id && <View style={styles.radioDot} />}
                </View>
              </Pressable>
            ))}
          </View>

          <View style={styles.section}>
            <TextInputField
              label="Coupon Code (Optional)"
              leftIcon="ticket-percent-outline"
              placeholder="Enter coupon code"
              value={coupon}
              onChangeText={setCoupon}
            />
          </View>

          <View style={styles.priceCard}>
            <Text style={styles.sectionTitle}>Order Summary</Text>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Course Price</Text>
              <Text style={styles.priceValue}>
                ${course.originalPrice?.toFixed(2) ?? course.price.toFixed(2)}
              </Text>
            </View>
            {discount > 0 && (
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Discount</Text>
                <Text style={styles.discountValue}>-${discount.toFixed(2)}</Text>
              </View>
            )}
            <View style={styles.divider} />
            <View style={styles.priceRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
            </View>
          </View>

          <Pressable
            style={styles.termsRow}
            onPress={() => setAgreedTerms(!agreedTerms)}
          >
            <View style={[styles.checkbox, agreedTerms && styles.checkboxChecked]}>
              {agreedTerms && (
                <MaterialCommunityIcons name="check" size={14} color={colors.textWhite} />
              )}
            </View>
            <Text style={styles.termsText}>
              I agree to the Terms of Service and Refund Policy
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, spacing.base) }]}>
        <View style={styles.footerPrice}>
          <Text style={styles.footerPriceLabel}>Total</Text>
          <Text style={styles.footerPriceValue}>${total.toFixed(2)}</Text>
        </View>
        <PrimaryButton
          title="CONFIRM ENROLLMENT"
          onPress={handleEnroll}
          loading={loading}
          disabled={!agreedTerms}
          style={StyleSheet.flatten([styles.enrollButton, !agreedTerms && styles.enrollButtonDisabled])}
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
    flex: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: spacing.lg,
    },
    errorText: {
      ...typography.body,
      textAlign: 'center',
      marginTop: spacing.xxxl,
    },
    courseCard: {
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      overflow: 'hidden',
      marginBottom: spacing.lg,
      ...shadows.card,
    },
    courseImage: {
      width: '100%',
      height: 160,
      resizeMode: 'cover',
    },
    courseInfo: {
      padding: spacing.base,
    },
    category: {
      ...typography.labelUpper,
      color: colors.primaryLight,
      fontSize: 10,
      marginBottom: spacing.xs,
    },
    courseTitle: {
      ...typography.h3,
      fontSize: 18,
      marginBottom: spacing.sm,
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      marginBottom: spacing.base,
    },
    ratingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    ratingText: {
      ...typography.bodySmall,
      fontWeight: '600',
    },
    instructorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingTop: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.borderSubtle,
    },
    instructorAvatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
    },
    instructorName: {
      ...typography.bodySmall,
      color: colors.textWhite,
      fontWeight: '600',
    },
    instructorTitle: {
      ...typography.caption,
    },
    section: {
      marginBottom: spacing.lg,
    },
    sectionTitle: {
      ...typography.h4,
      fontSize: 16,
      marginBottom: spacing.md,
    },
    includeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      marginBottom: spacing.sm,
    },
    includeText: {
      ...typography.bodySmall,
      color: colors.textPrimary,
    },
    paymentOption: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: radius.md,
      padding: spacing.base,
      marginBottom: spacing.sm,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      gap: spacing.md,
    },
    paymentOptionActive: {
      borderColor: colors.primary,
      backgroundColor: colors.infoBg,
    },
    paymentLabel: {
      ...typography.body,
      color: colors.textSecondary,
      flex: 1,
    },
    paymentLabelActive: {
      color: colors.textPrimary,
      fontWeight: '600',
    },
    radio: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 2,
      borderColor: colors.borderLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioActive: {
      borderColor: colors.primary,
    },
    radioDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: colors.primary,
    },
    priceCard: {
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      padding: spacing.lg,
      marginBottom: spacing.lg,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    priceRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.sm,
    },
    priceLabel: {
      ...typography.bodySmall,
    },
    priceValue: {
      ...typography.bodySmall,
      color: colors.textPrimary,
    },
    discountValue: {
      ...typography.bodySmall,
      color: colors.success,
      fontWeight: '600',
    },
    divider: {
      height: 1,
      backgroundColor: colors.borderSubtle,
      marginVertical: spacing.sm,
    },
    totalLabel: {
      ...typography.h4,
      fontSize: 16,
    },
    totalValue: {
      ...typography.h3,
      fontSize: 20,
      color: colors.primary,
    },
    termsRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing.sm,
      marginBottom: spacing.lg,
    },
    checkbox: {
      width: 22,
      height: 22,
      borderRadius: radius.xs,
      backgroundColor: colors.checkboxBg,
      borderWidth: 1,
      borderColor: colors.borderLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 2,
    },
    checkboxChecked: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    termsText: {
      ...typography.bodySmall,
      flex: 1,
      lineHeight: 20,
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
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.base,
    },
    footerPrice: {
      minWidth: 80,
    },
    footerPriceLabel: {
      ...typography.caption,
    },
    footerPriceValue: {
      ...typography.h3,
      fontSize: 20,
      color: colors.primary,
    },
    enrollButton: {
      flex: 1,
    },
    enrollButtonDisabled: {
      opacity: 0.5,
    },
  });
