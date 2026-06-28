import { spacing } from '../theme';

export const TAB_BAR_BASE_HEIGHT = 64;

export function getTabBarHeight(bottomInset: number): number {
  return TAB_BAR_BASE_HEIGHT + Math.max(bottomInset, spacing.sm);
}

export function getScrollBottomPadding(tabBarHeight: number, extra: number = spacing.lg): number {
  return tabBarHeight + extra;
}

export function getFooterBottomPadding(bottomInset: number, extra = spacing.base): number {
  return Math.max(bottomInset, spacing.base) + extra;
}
