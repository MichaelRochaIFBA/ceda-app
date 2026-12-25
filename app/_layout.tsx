import React from 'react';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DemoFlowProvider } from '../src/context/DemoFlowContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <DemoFlowProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
            contentStyle: { backgroundColor: '#F5F8FC' },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="step2" />
          <Stack.Screen name="step3" />
          <Stack.Screen name="step4" />
          <Stack.Screen name="step5" />
          <Stack.Screen name="step6" />
        </Stack>
      </DemoFlowProvider>
    </SafeAreaProvider>
  );
}
