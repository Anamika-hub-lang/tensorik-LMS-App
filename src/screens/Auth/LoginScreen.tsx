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
import { SecondaryButton } from '../../components/buttons/SecondaryButton';
import { TextInputField } from '../../components/inputs/TextInput';
import { radius, shadows, spacing } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { AuthStackParamList, RootStackParamList } from '../../types';
import { CompositeScreenProps } from '@react-navigation/native';

type Props = CompositeScreenProps<
  NativeStackScreenProps<AuthStackParamList, 'Login'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberDevice, setRememberDevice] = useState(false);
  const [loading, setLoading] = useState(false);
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.getParent()?.navigate('Main');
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
          <View style={styles.header}>
            <View style={styles.logoRow}>
              <MaterialCommunityIcons name="school" size={22} color={colors.accent} />
              <Text style={styles.logoText}>Lumina Learning</Text>
            </View>
            <Text style={styles.heading}>Welcome Back</Text>
            <Text style={styles.subheading}>
              Ignite your professional growth with our premium, high-focus learning environment.
            </Text>
          </View>

          <View style={styles.card}>
            <TextInputField
              label="Email Address"
              leftIcon="email-outline"
              placeholder="name@company.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TextInputField
              label="Password"
              leftIcon="lock-outline"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              rightAction={{
                label: 'Forgot password?',
                onPress: () => navigation.navigate('ForgotPassword'),
              }}
            />

            <Pressable
              style={styles.checkboxRow}
              onPress={() => setRememberDevice(!rememberDevice)}
            >
              <View style={[styles.checkbox, rememberDevice && styles.checkboxChecked]}>
                {rememberDevice && (
                  <MaterialCommunityIcons name="check" size={14} color={colors.textWhite} />
                )}
              </View>
              <Text style={styles.checkboxLabel}>Remember this device</Text>
            </Pressable>

            <PrimaryButton
              title="LOG IN TO LUMINA"
              onPress={handleLogin}
              loading={loading}
              style={styles.loginButton}
            />

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialRow}>
              <SecondaryButton
                title="Google"
                onPress={() => {}}
                icon={
                  <MaterialCommunityIcons name="google" size={18} color={colors.textPrimary} />
                }
              />
              <SecondaryButton
                title="SSO"
                onPress={() => {}}
                icon={
                  <MaterialCommunityIcons name="briefcase-outline" size={18} color={colors.textPrimary} />
                }
              />
            </View>
          </View>

          <Pressable
            style={styles.registerPrompt}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.registerText}>
              Don't have an account?{' '}
              <Text style={styles.registerLink}>Start your journey</Text>
            </Text>
          </Pressable>

          <View style={styles.legalLinks}>
            <Text style={styles.legalLink}>Privacy Policy</Text>
            <Text style={styles.legalLink}>Terms of Service</Text>
            <Text style={styles.legalLink}>Support</Text>
          </View>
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
    header: {
      alignItems: 'center',
      paddingTop: spacing.xxl,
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
    checkboxRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.lg,
      gap: spacing.sm,
    },
    checkbox: {
      width: 20,
      height: 20,
      borderRadius: radius.xs,
      backgroundColor: colors.checkboxBg,
      borderWidth: 1,
      borderColor: colors.borderLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkboxChecked: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    checkboxLabel: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },
    loginButton: {
      marginBottom: spacing.lg,
    },
    divider: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.lg,
      gap: spacing.sm,
    },
    dividerLine: {
      flex: 1,
      height: 1,
      backgroundColor: colors.borderLight,
    },
    dividerText: {
      ...typography.caption,
      color: colors.textMuted,
      letterSpacing: 0.5,
    },
    socialRow: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    registerPrompt: {
      alignItems: 'center',
      marginTop: spacing.xl,
      marginBottom: spacing.xl,
    },
    registerText: {
      ...typography.body,
      color: colors.textSecondary,
    },
    registerLink: {
      color: colors.accent,
      fontWeight: '700',
    },
    legalLinks: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingHorizontal: spacing.base,
    },
    legalLink: {
      ...typography.caption,
      fontSize: 10,
      color: colors.textMuted,
    },
  });
