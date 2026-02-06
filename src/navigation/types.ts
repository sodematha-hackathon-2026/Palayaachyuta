import type { StackScreenProps } from '@react-navigation/stack';

export type RootScreenProps<
  S extends keyof RootStackParamList = keyof RootStackParamList,
> = StackScreenProps<RootStackParamList, S>;

export type RootStackParamList = {
  splash: undefined;
  login: undefined;
  register: undefined;
  example: undefined;
  startup: undefined;
  mainTabs: undefined;
  home: undefined;
  panchanga: undefined;
  App: undefined;
};
