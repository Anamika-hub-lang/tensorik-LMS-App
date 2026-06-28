import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import { EnrollmentProvider } from './src/context/EnrollmentContext';
import { RootNavigator } from './src/navigation/RootNavigator';

function AppContent() {
  const { colors } = useTheme();
  return (
    <GestureHandlerRootView style={[styles.container, { backgroundColor: colors.background }]}>
      <RootNavigator />
    </GestureHandlerRootView>
  );
}

function AppLoader() {
  return (
    <View style={styles.loader}>
      <ActivityIndicator size="large" color="#3B82F6" />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider fallback={<AppLoader />}>
        <EnrollmentProvider>
          <AppContent />
        </EnrollmentProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0B1221',
  },
});
