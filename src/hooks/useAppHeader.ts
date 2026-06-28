import { CompositeNavigationProp, NavigatorScreenParams } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDrawer } from '../navigation/DrawerContext';
import { navigateToProfile } from '../utils/navigation';
import { MainTabParamList, RootStackParamList } from '../types';

type TabNav = BottomTabNavigationProp<MainTabParamList>;
type StackNav = NativeStackNavigationProp<RootStackParamList>;
type AppNav = CompositeNavigationProp<TabNav, StackNav>;

export function useAppHeader() {
  const { openDrawer } = useDrawer();

  const getHeaderProps = (navigation: AppNav, options?: { showBack?: boolean }) => ({
    showMenu: !options?.showBack,
    onMenuPress: openDrawer,
    onAvatarPress: () => navigateToProfile(navigation),
    onBackPress: options?.showBack ? () => navigation.goBack() : undefined,
  });

  return { openDrawer, getHeaderProps, navigateToProfile: (nav: AppNav) => navigateToProfile(nav) };
}

export type { AppNav };
