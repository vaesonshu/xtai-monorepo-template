/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import './styles/globals.css';

import { NewAppScreen } from '@react-native/new-app-screen';
import { PortalHost } from '@workspace/ui-native/portal';
import { cn } from '@workspace/ui-native/lib/utils';
import { StatusBar, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent isDarkMode={isDarkMode} />
      <PortalHost />
    </SafeAreaProvider>
  );
}

function AppContent({ isDarkMode }: { isDarkMode: boolean }) {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View
      className={cn(
        'flex-1 bg-background text-foreground',
        isDarkMode && 'dark',
      )}
    >
      <NewAppScreen
        templateFileName="src/App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

export default App;
