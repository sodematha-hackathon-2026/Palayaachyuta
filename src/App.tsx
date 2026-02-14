import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MMKV } from 'react-native-mmkv';
import { I18nextProvider } from 'react-i18next';

import { AuthProvider } from '@/context/AuthContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { AppModeProvider } from '@/context/AppModeContext';
import ApplicationNavigator from '@/navigation/Application';
import { ThemeProvider } from '@/theme';
import i18n from '@/i18n';
import '@/translations';

export const queryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      retry: false,
    },
    queries: {
      retry: false,
    },
  },
});

export const storage = new MMKV();

function App() {
  return (
    <GestureHandlerRootView>
      <QueryClientProvider client={queryClient}>
        <I18nextProvider i18n={i18n}>
          <ThemeProvider storage={storage}>
            <LanguageProvider>
              <AuthProvider>
                <AppModeProvider>
                  <ApplicationNavigator />
                </AppModeProvider>
              </AuthProvider>
            </LanguageProvider>
          </ThemeProvider>
        </I18nextProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}

export default App;
