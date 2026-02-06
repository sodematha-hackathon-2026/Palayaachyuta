export const Paths = {
  Splash: 'splash',
  Login: 'login',
  Register: 'register',
  Example: 'example',
  Startup: 'startup',
  MainTabs: 'mainTabs',
  Home: 'home',
  Panchanga: 'panchanga',
} as const;

export type PathsType = typeof Paths[keyof typeof Paths];
