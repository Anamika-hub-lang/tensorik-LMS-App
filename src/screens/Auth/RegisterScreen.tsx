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

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  const handleRegister = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('Login');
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
            <Text style={styles.heading}>Start Your Journey</Text>
            <Text style={styles.subheading}>
              Create your account and unlock access to premium learning experiences.
            </Text>
          </View>

          <View style={styles.card}>
            <TextInputField
              label="Full Name"
              leftIcon="account-outline"
              placeholder="Alex Rivera"
              value={name}
              onChangeText={setName}
            />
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
            />

            <PrimaryButton
              title="CREATE ACCOUNT"
              onPress={handleRegister}
              loading={loading}
              style={styles.registerButton}
            />
          </View>

          <Pressable style={styles.loginPrompt} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginText}>
              Already have an account?{' '}
              <Text style={styles.loginLink}>Log in</Text>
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
    registerButton: {
      marginTop: spacing.sm,
    },
    loginPrompt: {
      alignItems: 'center',
      marginTop: spacing.xl,
    },
    loginText: {
      ...typography.body,
      color: colors.textSecondary,
    },
    loginLink: {
      color: colors.accent,
      fontWeight: '700',
    },
  });
