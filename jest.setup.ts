// Mocks mínimos apenas nas fronteiras nativas/ícones/navegação que não executam fora do runtime mobile.
// Toda a lógica de estado, validação, componentes e telas executa o código real da aplicação.

jest.mock('@expo/vector-icons', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    Ionicons: ({ name, testID, accessibilityElementsHidden, importantForAccessibility }: {
      name: string;
      testID?: string;
      accessibilityElementsHidden?: boolean;
      importantForAccessibility?: string;
    }) =>
      React.createElement(Text, {
        testID: testID || `icon-${name}`,
        accessibilityElementsHidden,
        importantForAccessibility,
      }, name),
    FontAwesome6: ({ name, testID, accessibilityElementsHidden, importantForAccessibility }: {
      name: string;
      solid?: boolean;
      testID?: string;
      accessibilityElementsHidden?: boolean;
      importantForAccessibility?: string;
    }) =>
      React.createElement(Text, {
        testID: testID || `fa6-${name}`,
        accessibilityElementsHidden,
        importantForAccessibility,
      }, name),
  };
});

jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  const { View } = require('react-native');
  const defaultInsets = { top: 0, right: 0, bottom: 0, left: 0 };
  return {
    SafeAreaProvider: ({ children }: { children: React.ReactNode }) =>
      React.createElement(View, null, children),
    SafeAreaView: ({ children, ...props }: { children: React.ReactNode }) =>
      React.createElement(View, props, children),
    useSafeAreaInsets: () => defaultInsets,
    useSafeAreaFrame: () => ({ x: 0, y: 0, width: 390, height: 844 }),
  };
});

jest.mock('expo-status-bar', () => ({
  StatusBar: () => null,
}));
