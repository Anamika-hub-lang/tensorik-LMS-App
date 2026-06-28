import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { getScrollBottomPadding } from '../constants/layout';
import { spacing } from '../theme';

export function useScrollBottomPadding(extra: number = spacing.lg): number {
  const tabBarHeight = useBottomTabBarHeight();
  return getScrollBottomPadding(tabBarHeight, extra);
}
