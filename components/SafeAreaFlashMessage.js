import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FlashMessage from 'react-native-flash-message';

export default function SafeAreaFlashMessage() {
  const insets = useSafeAreaInsets();

  return (
    <View pointerEvents="box-none" style={[StyleSheet.absoluteFill, {
      top: insets.top,
      left: insets.left,
      right: insets.right,
      bottom: insets.bottom,
    }]}>
      <FlashMessage position="top" statusBarHeight={0} />
    </View>
  );
}
