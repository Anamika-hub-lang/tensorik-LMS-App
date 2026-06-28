import { CommonActions, NavigationProp, ParamListBase } from '@react-navigation/native';
import { MainTabParamList } from '../types';

type Nav = NavigationProp<ParamListBase>;

export function navigateToProfile(navigation: Nav) {
  const state = navigation.getState();
  const routeNames = state?.routeNames ?? [];

  if (routeNames.includes('Profile')) {
    navigation.navigate('Profile' as never);
    return;
  }

  navigation.dispatch(
    CommonActions.navigate({
      name: 'Main',
      params: { screen: 'Profile' satisfies keyof MainTabParamList },
    })
  );
}

export function navigateToTab(navigation: Nav, screen: keyof MainTabParamList) {
  const state = navigation.getState();
  const routeNames = state?.routeNames ?? [];

  if (routeNames.includes(screen)) {
    navigation.navigate(screen as never);
    return;
  }

  navigation.dispatch(
    CommonActions.navigate({
      name: 'Main',
      params: { screen },
    })
  );
}
