import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '../../components/buttons/PrimaryButton';
import { TextInputField } from '../../components/inputs/TextInput';
import { radius, shadows, spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { AuthStackParamList } from '../../types';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

export function ForgotPasswordScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  const handleReset = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textWhite} />
          </Pressable>

          <View style={styles.header}>
            <View style={styles.logoRow}>
              <MaterialCommunityIcons name="school" size={22} color={colors.accent} />
              <Text style={styles.logoText}>Lumina Learning</Text>
            </View>
            <Text style={styles.heading}>Reset Password</Text>
            <Text style={styles.subheading}>
              Enter your email address and we'll send you instructions to reset your password.
            </Text>
          </View>

          <View style={styles.card}>
            {sent ? (
              <View style={styles.successContainer}>
                <MaterialCommunityIcons name="email-check-outline" size={48} color={colors.primary} />
                <Text style={styles.successTitle}>Check your email</Text>
                <Text style={styles.successMessage}>
                  We've sent password reset instructions to {email || 'your email'}.
                </Text>
              </View>
            ) : (
              <>
                <TextInputField
                  label="Email Address"
                  leftIcon="email-outline"
                  placeholder="name@company.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                <PrimaryButton
                  title="SEND RESET LINK"
                  onPress={handleReset}
                  loading={loading}
                />
              </>
            )}
          </View>

          <Pressable style={styles.backToLogin} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.backToLoginText}>
              Back to <Text style={styles.link}>Log in</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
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
      flexGrow: 1,
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xxl,
    },
    backButton: {
      paddingTop: spacing.md,
      paddingBottom: spacing.sm,
      alignSelf: 'flex-start',
    },
    header: {
      alignItems: 'center',
      paddingBottom: spacing.xl,
    },
    logoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      marginBottom: spacing.xl,
    },
    logoText: {
      ...typography.body,
      fontWeight: '600',
      color: colors.textPrimary,
    },
    heading: {
      ...typography.h1,
      marginBottom: spacing.md,
    },
    subheading: {
      ...typography.body,
      textAlign: 'center',
      paddingHorizontal: spacing.base,
    },
    card: {
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      padding: spacing.lg,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      ...shadows.card,
    },
    successContainer: {
      alignItems: 'center',
      paddingVertical: spacing.xl,
    },
    successTitle: {
      ...typography.h3,
      marginTop: spacing.base,
      marginBottom: spacing.sm,
    },
    successMessage: {
      ...typography.body,
      textAlign: 'center',
    },
    backToLogin: {
      alignItems: 'center',
      marginTop: spacing.xl,
    },
    backToLoginText: {
      ...typography.body,
      color: colors.textSecondary,
    },
    link: {
      color: colors.accent,
      fontWeight: '700',
    },
  });
